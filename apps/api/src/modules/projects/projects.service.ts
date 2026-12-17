import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

export interface ProjectDto {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  description?: string;
  imageUrl?: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

const mockProjects = [
  {
    id: 'proj-1',
    title: 'Kuliner 24 jam',
    slug: 'kuliner24jam',
    summary: 'Sistem Kasir Kuliner adalah aplikasi fullstack yang dikembangkan sebagai proyek Uji Kompetensi Keahlian (UKL). Sistem ini dirancang untuk memfasilitasi operasional restoran/kafe dengan dua hak akses utama yaitu kasir dan admin',
    description: 'LayerVault is an open-source CMS built specifically for digital illustrators who want to showcase the anatomy of their artwork. Built with NestJS microservices and a Next.js App Router frontend.',
    imageUrl: '/projects/kuliner24jam.jpg',
    stack: ['NestJS', 'PostgreSQL', 'Next.js', 'Prisma', 'TypeScript'],
    repoUrl: 'https://github.com/qwertymyz/Kuliner_UKL',
    liveUrl: 'https://layervault-demo.vercel.app',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'proj-2',
    title: 'Flipbook Engine',
    slug: 'flipbook-engine',
    summary: 'Custom HTML5 Canvas & WebGL animation previewer designed to load exported FlipaClip image sequences with onion-skinning and variable FPS controls.',
    description: 'An interactive 2D animation playback engine that provides frame-by-frame scrubbing, onion skin overlaying, and real-time playback speed control in the browser.',
    imageUrl: '/projects/flipbook-engine.jpg',
    stack: ['TypeScript', 'HTML5 Canvas', 'React', 'Tailwind CSS'],
    repoUrl: 'https://github.com/example/flipbook-engine',
    liveUrl: 'https://flipbook-engine.vercel.app',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'proj-3',
    title: 'School Absentee',
    slug: 'school-absentee',
    summary: 'A school management system for tracking student attendance, grades, and school announcements.',
    description: 'Designed with Express & NestJS, featuring JWT authentication, role-based access control, and webhooks for Discord notifications on artwork approvals.',
    imageUrl: '/projects/school-absentee.jpg',
    stack: ['NestJS', 'Express', 'PostgreSQL', 'Docker', 'Redis'],
    repoUrl: 'https://github.com/example/anime-track-api',
    liveUrl: 'https://api-anime-track.render.com',
    createdAt: new Date().toISOString(),
  },
];

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) { }

  async findAll() {
    if (this.prisma.isConnected && this.prisma.project) {
      try {
        const dbProjects = await this.prisma.project.findMany({
          orderBy: { createdAt: 'desc' },
        });
        if (dbProjects.length > 0) return dbProjects;
      } catch (e) {
        // Fall back to mock
      }
    }
    return mockProjects;
  }

  async findOneBySlug(slug: string) {
    if (this.prisma.isConnected && this.prisma.project) {
      try {
        const project = await this.prisma.project.findUnique({ where: { slug } });
        if (project) return project;
      } catch (e) {
        // Fall back
      }
    }
    const mock = mockProjects.find((p) => p.slug === slug);
    if (!mock) throw new NotFoundException(`Project "${slug}" not found`);
    return mock;
  }
}
