import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

const mockArtworks = [
  {
    id: 'art-1',
    title: 'Andra Laut & Kaniraras Valeska',
    slug: 'andra-kaniraras',
    imageUrl: '/drawings/fullrender.png',
    description: 'A 2D digital character illustration featuring Andra Laut and Kaniraras Valeska.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art-2',
    title: 'Character Concept 2',
    slug: 'character-concept-2',
    imageUrl: '/drawings/fullrender2.png',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art-3',
    title: 'Character Concept 3',
    slug: 'character-concept-3',
    imageUrl: '/drawings/IMG_5881.PNG',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art-4',
    title: 'Character Concept 4',
    slug: 'character-concept-4',
    imageUrl: '/drawings/IMG_5882.PNG',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art-5',
    title: 'Character Concept 5',
    slug: 'character-concept-5',
    imageUrl: '/drawings/IMG_5883.PNG',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art-6',
    title: 'Character Concept 6',
    slug: 'character-concept-6',
    imageUrl: '/drawings/IMG_5884.PNG',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
  },
];

@Injectable()
export class ArtworksService {
  constructor(private prisma: PrismaService) { }

  async findAll() {
    if (this.prisma.isConnected && this.prisma.artwork) {
      try {
        const dbArtworks = await this.prisma.artwork.findMany({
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
        });
        if (artwork) return artwork;
      } catch (e) {
        // Fall back
      }
    }
    return mockArtworks.find((a) => a.slug === slug) || mockArtworks[0];
  }
}
