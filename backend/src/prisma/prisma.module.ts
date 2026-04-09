// Import Module decorator from NestJS.
import { Module } from '@nestjs/common';

// Import the Prisma service.
import { PrismaService } from './prisma.service';

// Define the Prisma module.
@Module({
  // Register PrismaService so NestJS can create it.
  providers: [PrismaService],

  // Export PrismaService so other modules can use it.
  exports: [PrismaService],
})
export class PrismaModule {}