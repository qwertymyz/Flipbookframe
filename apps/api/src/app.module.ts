import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { ArtworksModule } from './modules/artworks/artworks.module';
import { AnimationsModule } from './modules/animations/animations.module';
import { ContactModule } from './modules/contact/contact.module';

@Module({
  imports: [
    PrismaModule,
    ProjectsModule,
    ArtworksModule,
    AnimationsModule,
    ContactModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
