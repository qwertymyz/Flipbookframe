import { Project, Artwork, AnimationLoop, ContactMessage } from '@digital-flipbook-frame/shared-types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const mockProjects: Project[] = [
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

const mockArtworks: Artwork[] = [
  {
    id: 'art-1',
    title: 'Andra Laut & Kaniraras Valeska',
    slug: 'andra-kaniraras',
    imageUrl: '/drawings/fullrender.png',
    description: 'A 2D digital character illustration featuring Andra Laut and Kaniraras Valeska.',
    createdAt: new Date().toISOString(),
    layers: [],
  },
  {
    id: 'art-2',
    title: 'Character Concept 2',
    slug: 'character-concept-2',
    imageUrl: '/drawings/fullrender2.png',
    description: '2D digital character drawing and illustration concept created in MediBang for the FlipaClip animation series.',
    createdAt: new Date().toISOString(),
    layers: [],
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

const mockAnimations: AnimationLoop[] = [
  {
    id: 'anim-1',
    title: 'Michael & Paul',
    videoUrl: '/animations/michaelpaul.mp4',
    fps: 3,
    durationMs: 15068,
    tags: ['FlipaClip', '2D Frame-by-Frame', 'Character', 'Michael Jackson'],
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

export async function fetchProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/projects`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockProjects;
  }
}

export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/projects/${slug}`, { next: { revalidate: 60 } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockProjects.find((p) => p.slug === slug) ?? null;
  }
}

export async function fetchArtworks(): Promise<Artwork[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/artworks`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockArtworks;
  }
}

export async function fetchArtworkBySlug(slug: string): Promise<Artwork | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/artworks/${slug}`, { next: { revalidate: 60 } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockArtworks.find((a) => a.slug === slug) ?? null;
  }
}

export async function fetchAnimations(): Promise<AnimationLoop[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/animations`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API fetch failed');
    return await res.json();
  } catch (e) {
    return mockAnimations;
  }
}

export async function sendContactMessage(data: ContactMessage): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (e) {
    return { success: false, message: 'An error occurred while sending your message.' };
  }
}
