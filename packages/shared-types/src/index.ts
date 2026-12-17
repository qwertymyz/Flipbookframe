export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description?: string;
  imageUrl?: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  createdAt: string | Date;
}

export interface Layer {
  id: string;
  name: string;
  imageUrl: string;
  order: number;
  artworkId: string;
  visible?: boolean;
}

export interface Artwork {
  id: string;
  title: string;
  slug: string;
  imageUrl: string;
  description?: string;
  layers: Layer[];
  createdAt: string | Date;
}

export interface AnimationLoop {
  id: string;
  title: string;
  videoUrl: string;
  fps: number;
  durationMs: number;
  tags: string[];
  createdAt: string | Date;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  message: string;
  createdAt?: string | Date;
}
