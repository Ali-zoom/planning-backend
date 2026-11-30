import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ConfigModule } from '@nestjs/config';
import { ProjectsModule } from './projects/projects.module.js';
import { MakawentModle } from './makawenat/makawenat.module.js';

@Module({
  imports: [
    PrismaModule,
    ProjectsModule,
    MakawentModle,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
