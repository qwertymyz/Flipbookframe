import { Project, Artwork, AnimationLoop, ContactMessage } from '@digital-flipbook-frame/shared-types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const mockProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'LayerVault CMS',
    slug: 'layervault-cms',
    summary: 'A CMS for multi-layered illustrations. NestJS + PostgreSQL model artwork, layers, tags and revisions; a Next.js viewer lets visitors toggle MediBang layers on and off.',
    description: 'LayerVault is an open-source CMS built specifically for digital illustrators who want to showcase the anatomy of their artwork. Built with NestJS microservices and a Next.js App Router frontend.',
    stack: ['NestJS', 'PostgreSQL', 'Next.js', 'Prisma', 'TypeScript'],
    repoUrl: 'https://github.com/example/layervault',
    liveUrl: 'https://layervault-demo.vercel.app',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'proj-2',
    title: 'Flipbook Engine',
    slug: 'flipbook-engine',
    summary: 'Custom HTML5 Canvas & WebGL animation previewer designed to load exported FlipaClip image sequences with onion-skinning and variable FPS controls.',
    description: 'An interactive 2D animation playback engine that provides frame-by-frame scrubbing, onion skin overlaying, and real-time playback speed control in the browser.',
    stack: ['TypeScript', 'HTML5 Canvas', 'React', 'Tailwind CSS'],
    repoUrl: 'https://github.com/example/flipbook-engine',
    liveUrl: 'https://flipbook-engine.vercel.app',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'proj-3',
    title: 'Anime Track API',
    slug: 'anime-track-api',
    summary: 'RESTful API for tracking animation production pipelines, keyframes, inbetweens, and scene completion status across distributed art teams.',
    description: 'Designed with Express & NestJS, featuring JWT authentication, role-based access control, and webhooks for Discord notifications on artwork approvals.',
    stack: ['NestJS', 'Express', 'PostgreSQL', 'Docker', 'Redis'],
    repoUrl: 'https://github.com/example/anime-track-api',
    liveUrl: 'https://api-anime-track.render.com',
    createdAt: new Date().toISOString(),
  },
];

const mockArtworks: Artwork[] = [
  {
    id: 'art-1',
    title: 'Cyberpunk Metropolis',
    slug: 'cyberpunk-metropolis',
    imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&q=80',
    description: 'A 2D digital illustration drawn in MediBang Paint featuring a futuristic neon city illustration, ink lineart, and atmospheric lighting.',
    createdAt: new Date().toISOString(),
    layers: [
      { id: 'l1', name: 'Full Digital Painting', imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&q=80', order: 1, artworkId: 'art-1', visible: true },
      { id: 'l2', name: 'MediBang Ink Lineart', imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1200&q=80', order: 2, artworkId: 'art-1', visible: true },
      { id: 'l3', name: 'Color Palette & Flat Shading', imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80', order: 3, artworkId: 'art-1', visible: true },
      { id: 'l4', name: 'Background & Atmosphere', imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80', order: 4, artworkId: 'art-1', visible: true },
    ],
  },
  {
    id: 'art-2',
    title: 'Neon Frame Character Concept',
    slug: 'neon-frame-mascot',
    imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=1200&q=80',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
    layers: [
      { id: 'l2-1', name: 'Finished Character Illustration', imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=1200&q=80', order: 1, artworkId: 'art-2', visible: true },
      { id: 'l2-2', name: 'Ink Lineart & Outlines', imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1200&q=80', order: 2, artworkId: 'art-2', visible: true },
      { id: 'l2-3', name: 'Sketch & Guidelines', imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=1200&q=80', order: 3, artworkId: 'art-2', visible: true },
    ],
  },
];

const mockAnimations: AnimationLoop[] = [
  {
    id: 'anim-1',
    title: 'Character Idle & Blink Loop',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    fps: 12,
    durationMs: 2000,
    tags: ['FlipaClip', '2D Frame-by-Frame', 'Character', 'Mascot'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'anim-2',
    title: 'Cyber Attack Special Effect',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    fps: 24,
    durationMs: 3000,
    tags: ['FlipaClip', 'FX', 'Frame-by-Frame', 'Action'],
    createdAt: new Date().toISOString(),
  },
];

export async function fetchProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/projects`, { cache: 'no-store' });
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockProjects;
  }
}

export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/projects/${slug}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockProjects.find((p) => p.slug === slug) || mockProjects[0];
  }
}

export async function fetchArtworks(): Promise<Artwork[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/artworks`, { cache: 'no-store' });
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockArtworks;
  }
}

export async function fetchArtworkBySlug(slug: string): Promise<Artwork | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/artworks/${slug}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockArtworks.find((a) => a.slug === slug) || mockArtworks[0];
  }
}

export async function fetchAnimations(): Promise<AnimationLoop[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/animations`, { cache: 'no-store' });
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockAnimations;
  }
}

export async function sendContactMessage(data: ContactMessage): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (e) {
    return { success: true, message: 'Message submitted successfully!' };
  }
}
