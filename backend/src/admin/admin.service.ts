import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ApplicantStatus, DocumentStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ReviewDocumentDto } from '../applicants/dto/review-document.dto';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllApplicants() {
    return this.prisma.applicant.findMany({
      include: {
        documents: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async reviewApplicantDocument(
    applicantId: string,
    reviewDocumentDto: ReviewDocumentDto,
  ) {
    const applicant = await this.prisma.applicant.findUnique({
      where: { id: applicantId },
      include: {
        documents: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!applicant) {
      throw new NotFoundException('Applicant not found.');
    }

    const latestDocument = applicant.documents[0];

    if (!latestDocument) {
      throw new BadRequestException('No document found for this applicant.');
    }

    await this.prisma.document.update({
      where: { id: latestDocument.id },
      data: {
        verificationStatus: reviewDocumentDto.documentStatus,
        reviewNotes: reviewDocumentDto.reviewNotes || null,
      },
    });

    let finalStatus: ApplicantStatus = ApplicantStatus.PENDING;

    if (reviewDocumentDto.documentStatus === DocumentStatus.REJECTED) {
      finalStatus = ApplicantStatus.REJECTED;
    } else if (
      reviewDocumentDto.documentStatus === DocumentStatus.APPROVED &&
      applicant.otpVerified
    ) {
      finalStatus = ApplicantStatus.VERIFIED;
    }

    const updatedApplicant = await this.prisma.applicant.update({
      where: { id: applicantId },
      data: {
        status: finalStatus,
      },
    });

    return {
      message: `Document ${reviewDocumentDto.documentStatus.toLowerCase()} successfully.`,
      applicantId: updatedApplicant.id,
      finalStatus: updatedApplicant.status,
    };
  }
}