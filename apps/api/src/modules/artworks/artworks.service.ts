import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

const withLayers = (artworkId: string, items: [string, string][]) =>
  items.map(([name, imageUrl], i) => ({
    id: `${artworkId}-layer-${i + 1}`,
    name,
    imageUrl,
    order: i + 1,
    artworkId,
  }));

const mockArtworks = [
  {
    id: 'art-1',
    title: 'Andra Laut & Kaniraras Valeska',
    slug: 'andra-kaniraras',
    imageUrl: '/drawings/fullrender.png',
    description: 'A 2D digital character illustration featuring Andra Laut and Kaniraras Valeska.',
    createdAt: new Date().toISOString(),
    layers: withLayers('art-1', [
      ['Sketch', '/drawings/onlysketch.png'],
      ['Flat Colors', '/drawings/flatcolors.png'],
      ['Characters Only', '/drawings/withoutbackground.png'],
      ['Full Render', '/drawings/fullrender.png'],
    ]),
  },
  {
    id: 'art-2',
    title: 'Character Concept 2',
    slug: 'character-concept-2',
    imageUrl: '/drawings/fullrender2.png',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
    layers: withLayers('art-2', [
      ['Sketch', '/drawings/onlysketch2.png'],
      ['Flat Colors', '/drawings/flatcolors2.png'],
      ['Full Render', '/drawings/fullrender2.png'],
    ]),
  },
  {
    id: 'art-3',
    title: 'Character Concept 3',
    slug: 'character-concept-3',
    imageUrl: '/drawings/IMG_5881.PNG',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
    layers: [],
  },
  {
    id: 'art-4',
    title: 'Character Concept 4',
    slug: 'character-concept-4',
    imageUrl: '/drawings/IMG_5882.PNG',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
    layers: [],
  },
  {
    id: 'art-5',
    title: 'Character Concept 5',
    slug: 'character-concept-5',
    imageUrl: '/drawings/IMG_5883.PNG',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
    layers: [],
  },
  {
    id: 'art-6',
    title: 'Character Concept 6',
    slug: 'character-concept-6',
    imageUrl: '/drawings/IMG_5884.PNG',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
    layers: [],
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
          include: { layers: { orderBy: { order: 'asc' } } },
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
    const mock = mockArtworks.find((a) => a.slug === slug);
    if (!mock) throw new NotFoundException(`Artwork "${slug}" not found`);
    return mock;
  }
}
