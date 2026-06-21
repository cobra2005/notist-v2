import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { LabelsModule } from './labels/labels.module.js';

@Module({
  imports: [PrismaModule, AuthModule, LabelsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
