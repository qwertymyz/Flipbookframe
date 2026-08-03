import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

const mockArtworks = [
  {
    id: 'art-1',
    title: 'Andra Laut & Kaniraras Valeska',
    slug: 'andra-kaniraras',
    imageUrl: '/drawings/fullrender.png',
    description: 'A 2D digital character illustration featuring Andra Laut and Kaniraras Valeska, showing the full process from sketch to final render.',
    createdAt: new Date().toISOString(),
    layers: [
      { id: 'l1', name: 'Final Render with Background', imageUrl: '/drawings/fullrender.png', order: 1, artworkId: 'art-1'},
      { id: 'l2', name: 'No Background', imageUrl: '/drawings/withoutbackground.png', order: 2, artworkId: 'art-1'},
      { id: 'l3', name: 'Base Flat Colors', imageUrl: '/drawings/flatcolors.png', order: 3, artworkId: 'art-1'},
      { id: 'l4', name: 'Initial Sketch & Lineart', imageUrl: '/drawings/onlysketch.png', order: 4, artworkId: 'art-1'},
    ],
  },
  {
    id: 'art-2',
    title: 'Character Concept 2',
    slug: 'character-concept-2',
    imageUrl: '/drawings/fullrender2.png',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
    layers: [
      { id: 'l2-1', name: 'Finished Character Illustration', imageUrl: '/drawings/fullrender2.png', order: 1, artworkId: 'art-2'},
      { id: 'l2-2', name: 'Flat Colors', imageUrl: '/drawings/flatcolors2.png', order: 2, artworkId: 'art-2'},
      { id: 'l2-3', name: 'Sketch & Guidelines', imageUrl: '/drawings/onlysketch2.png', order: 3, artworkId: 'art-2'},
    ],
  },
];

@Injectable()
export class ArtworksService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    if (this.prisma.isConnected && this.prisma.artwork) {
      try {
        const dbArtworks = await this.prisma.artwork.findMany({
          include: { layers: { orderBy: { order: 'asc' } } },
          orderBy: { createdAt: 'desc' },
        });
        if (dbArtworks.length > 0) return dbArtworks;
      } catch (e) {
        // Fall back to mock
      }
    }
    return mockArtworks;
  }

  async findOneBySlug(slug: string) {
    if (this.prisma.isConnected && this.prisma.artwork) {
      try {
        const artwork = await this.prisma.artwork.findUnique({
          where: { slug },
          include: { layers: { orderBy: { order: 'asc' } } },
        });
        if (artwork) return artwork;
      } catch (e) {
        // Fall back
      }
    }
    return mockArtworks.find((a) => a.slug === slug) || mockArtworks[0];
  }
}
