import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  public isConnected = false;
  private client: PrismaClient | null = null;

  get project() { return this.client?.project; }
  get artwork() { return this.client?.artwork; }
  get layer() { return this.client?.layer; }
  get animationLoop() { return this.client?.animationLoop; }
  get contactMessage() { return this.client?.contactMessage; }

  async onModuleInit() {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      this.logger.warn('DATABASE_URL is not set. API will run in mock/fallback data mode.');
      return;
    }

    try {
      // Prisma v7 requires a driver adapter — use @prisma/adapter-pg
      const { Pool } = await import('pg');
      const { PrismaPg } = await import('@prisma/adapter-pg');
      const pool = new Pool({ connectionString });
      const adapter = new PrismaPg(pool);
      this.client = new PrismaClient({ adapter } as any);
      await this.client.$connect();
      this.isConnected = true;
      this.logger.log('✅ Connected to PostgreSQL via Prisma + pg adapter');
    } catch (error) {
      this.logger.warn(`Could not connect to PostgreSQL: ${(error as Error).message}`);
      this.logger.warn('API will run in mock/fallback data mode.');
      this.client = null;
      this.isConnected = false;
    }
  }

  async onModuleDestroy() {
    if (this.client && this.isConnected) {
      await this.client.$disconnect();
    }
  }
}
