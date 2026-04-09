// Import enum for document status.
import { DocumentStatus } from '@prisma/client';

// Import validation decorators.
import { IsEnum, IsOptional, IsString } from 'class-validator';

// DTO for admin reviewing a document.
export class ReviewDocumentDto {
  // Document status must be APPROVED or REJECTED.
  @IsEnum(DocumentStatus)
  documentStatus: DocumentStatus;

  // Review notes are optional.
  @IsOptional()
  @IsString()
  reviewNotes?: string;
}