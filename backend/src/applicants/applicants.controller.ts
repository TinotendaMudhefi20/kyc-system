import {
  Body,
  Controller,
  Get,
  Param,
  ParseFilePipe,
  ParseUUIDPipe,
  Post,
  UploadedFile,
  UseInterceptors,
  ValidationPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApplicantsService } from './applicants.service';
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { UploadDocumentDto } from './dto/upload-document.dto';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('applicants')
export class ApplicantsController {
  constructor(private readonly applicantsService: ApplicantsService) {}

  @Post()
  createApplicant(
    @Body(ValidationPipe) createApplicantDto: CreateApplicantDto,
  ) {
    return this.applicantsService.createApplicant(createApplicantDto);
  }

  @Post(':id/verify-otp')
  verifyOtp(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body(ValidationPipe) verifyOtpDto: VerifyOtpDto,
  ) {
    return this.applicantsService.verifyOtp(id, verifyOtpDto);
  }

  @Post(':id/documents')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) => {
          const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          callback(
            null,
            `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`,
          );
        },
      }),


      
      fileFilter: (req, file, callback) => {
        const allowedMimeTypes = [
          'image/jpeg',
          'image/jpg',
          'image/png',
          'application/pdf',
        ];

        if (allowedMimeTypes.includes(file.mimetype)) {
          callback(null, true);
        } else {
          callback(new Error('Only JPG, PNG, and PDF files are allowed.'), false);
        }
      },
      limits: {
        fileSize: 5 * 1024 * 1024,
      },
    }),
  )
  uploadDocument(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body(ValidationPipe) uploadDocumentDto: UploadDocumentDto,
    @UploadedFile(
      new ParseFilePipe({
        fileIsRequired: true,
      }),
    )
    file: Express.Multer.File,
  ) {
    return this.applicantsService.uploadDocument(id, uploadDocumentDto, file);
  }

  @Get(':id/status')
  getApplicantStatus(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.applicantsService.getApplicantStatus(id);
  }
}