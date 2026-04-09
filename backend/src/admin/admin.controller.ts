import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  ValidationPipe,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { ReviewDocumentDto } from '../applicants/dto/review-document.dto';
import { UseGuards } from '@nestjs/common';


@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('applicants')
  getAllApplicants() {
    return this.adminService.getAllApplicants();
  }

  @Patch('applicants/:id/review')
  reviewApplicantDocument(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body(ValidationPipe) reviewDocumentDto: ReviewDocumentDto,
  ) {
    return this.adminService.reviewApplicantDocument(id, reviewDocumentDto);
  }
}