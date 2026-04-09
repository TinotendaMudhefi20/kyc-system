// Import Injectable so NestJS can inject this service where needed.
import { Injectable, OnModuleInit } from '@nestjs/common';

// Import PrismaClient from the generated Prisma package.
import { PrismaClient } from '@prisma/client';

// Make this service injectable and extend PrismaClient.
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  // This method runs automatically when the NestJS module initializes.
  async onModuleInit() {
    // Connect Prisma to the PostgreSQL database.
    await this.$connect();
  }
}