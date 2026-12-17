import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

const mockAnimations = [
  {
    id: 'anim-1',
    title: 'Michael & Paul',
    videoUrl: '/animations/michaelpaul.mp4',
    fps: 3,
    durationMs: 15068,
    tags: ['FlipaClip', '2D Frame-by-Frame', 'Paul Mccartney', 'Michael Jackson'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'anim-2',
    title: 'Go Away Weezer',
    videoUrl: '/animations/goawayweezer.mp4',
    fps: 30,
    durationMs: 32971,
    tags: ['FlipaClip', 'Animation', 'Frame-by-Frame'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'anim-3',
    title: 'Original Character',
    videoUrl: '/animations/originalcharacter.mp4',
    fps: 50,
    durationMs: 28120,
    tags: ['FlipaClip', '2D Frame-by-Frame', 'Animation'],
    createdAt: new Date().toISOString(),
  },
];

@Injectable()
export class AnimationsService {
  constructor(private prisma: PrismaService) { }

  async findAll() {
    if (this.prisma.isConnected && this.prisma.animationLoop) {
      try {
        const dbAnimations = await this.prisma.animationLoop.findMany({
          orderBy: { createdAt: 'desc' },
        });
        if (dbAnimations.length > 0) return dbAnimations;
      } catch (e) {
        // Fall back
      }
    }
    return mockAnimations;
  }
}
