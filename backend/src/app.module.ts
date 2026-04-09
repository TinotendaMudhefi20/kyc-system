
import { Module } from '@nestjs/common';
import { ApplicantsModule } from './applicants/applicants.module';
import { AdminModule } from './admin/admin.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';




@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    ApplicantsModule,
    AdminModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
