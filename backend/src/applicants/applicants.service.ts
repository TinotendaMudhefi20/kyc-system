import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ApplicantStatus, DocumentStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { UploadDocumentDto } from './dto/upload-document.dto';

@Injectable()
export class ApplicantsService {
  constructor(private readonly prisma: PrismaService) {}

  private generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async createApplicant(createApplicantDto: CreateApplicantDto) {
    const existingApplicant = await this.prisma.applicant.findFirst({
      where: {
        OR: [
          { email: createApplicantDto.email },
          { nationalId: createApplicantDto.nationalId },
        ],
      },
    });

    if (existingApplicant) {
      throw new BadRequestException(
        'An applicant with this email or national ID already exists.',
      );
    }

    const otpCode = this.generateOtp();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const applicant = await this.prisma.applicant.create({
      data: {
        ...createApplicantDto,
        otpCode,
        otpExpiresAt,
        status: ApplicantStatus.PENDING,
      },
    });

    console.log(`OTP for ${applicant.email}: ${otpCode}`);

    return {
      message: 'Application created successfully. OTP generated.',
      applicantId: applicant.id,
      status: applicant.status,
      demoOtp: otpCode,
    };
  }

  async verifyOtp(applicantId: string, verifyOtpDto: VerifyOtpDto) {
    const applicant = await this.prisma.applicant.findUnique({
      where: { id: applicantId },
    });

    if (!applicant) {
      throw new NotFoundException('Applicant not found.');
    }

    if (!applicant.otpCode || !applicant.otpExpiresAt) {
      throw new BadRequestException('No OTP found for this applicant.');
    }

    if (new Date() > applicant.otpExpiresAt) {
      throw new BadRequestException('OTP has expired.');
    }

    if (applicant.otpCode !== verifyOtpDto.otp) {
      throw new BadRequestException('Invalid OTP.');
    }

    const updatedApplicant = await this.prisma.applicant.update({
      where: { id: applicantId },
      data: {
        otpVerified: true,
        otpCode: null,
        otpExpiresAt: null,
      },
    });

    return {
      message: 'OTP verified successfully.',
      applicantId: updatedApplicant.id,
      otpVerified: updatedApplicant.otpVerified,
    };
  }

  async uploadDocument(
    applicantId: string,
    uploadDocumentDto: UploadDocumentDto,
    file: Express.Multer.File,
  ) {
    const applicant = await this.prisma.applicant.findUnique({
      where: { id: applicantId },
    });

    if (!applicant) {
      throw new NotFoundException('Applicant not found.');
    }

    if (!applicant.otpVerified) {
      throw new BadRequestException(
        'OTP must be verified before uploading documents.',
      );
    }

    if (!file) {
      throw new BadRequestException('No file uploaded.');
    }

    const document = await this.prisma.document.create({
  data: {
    applicantId,
    documentType: uploadDocumentDto.documentType,
    fileName: file.originalname,
    filePath: file.path,
    fileUrl: `/uploads/${file.filename}`,
    verificationStatus: DocumentStatus.PENDING,
  },
});

    return {
      message: 'Document uploaded successfully and pending review.',
      document,
    };
  }

  async getApplicantStatus(applicantId: string) {
    const applicant = await this.prisma.applicant.findUnique({
      where: { id: applicantId },
      include: {
        documents: true,
      },
    });

    if (!applicant) {
      throw new NotFoundException('Applicant not found.');
    }

    const latestDocument =
      applicant.documents.length > 0
        ? applicant.documents[applicant.documents.length - 1]
        : null;

    return {
      applicantId: applicant.id,
      fullName: applicant.fullName,
      email: applicant.email,
      otpVerified: applicant.otpVerified,
      documentStatus: latestDocument
        ? latestDocument.verificationStatus
        : 'NOT_UPLOADED',
      finalStatus: applicant.status,
    };
  }
}