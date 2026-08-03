import { Controller, Get, Param } from '@nestjs/common';
import { ArtworksService } from './artworks.service';

@Controller('artworks')
export class ArtworksController {
  constructor(private readonly artworksService: ArtworksService) {}

  @Get()
  findAll() {
    return this.artworksService.findAll();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.artworksService.findOneBySlug(slug);
  }
}
