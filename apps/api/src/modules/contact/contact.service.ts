import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateContactDto } from './contact.dto';
import * as nodemailer from 'nodemailer';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);
  private readonly targetEmail: string;
  private readonly smtpUser: string | undefined;
  private transporter: nodemailer.Transporter | null = null;

  constructor(private prisma: PrismaService) {
    this.targetEmail = process.env.CONTACT_EMAIL || 'irfanazhat@gmail.com';
    this.smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
    // App Password Gmail sering ditulis dengan spasi (xxxx xxxx xxxx xxxx); spasinya harus dibuang.
    const smtpPass = (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

    if (this.smtpUser && smtpPass) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: process.env.SMTP_SECURE === 'true',
        auth: { user: this.smtpUser, pass: smtpPass },
      });

      // Cek login SMTP sekali saat start, supaya salah password langsung kelihatan di log.
      this.transporter
        .verify()
        .then(() => this.logger.log(`SMTP siap. Pesan akan dikirim ke ${this.targetEmail}`))
        .catch((err: Error) =>
          this.logger.error(`SMTP GAGAL login: ${err.message}. Cek SMTP_USER / SMTP_PASS di apps/api/.env`),
        );
    } else {
      this.logger.warn(
        'SMTP_USER / SMTP_PASS belum diisi di apps/api/.env, jadi email TIDAK bisa dikirim lewat API.',
      );
    }
  }

  async create(dto: CreateContactDto) {
    this.logger.log(`Pesan masuk dari ${dto.name} (${dto.email})`);

    // 1. Simpan ke database lebih dulu supaya pesan tidak hilang kalau email gagal.
    let savedToDb = false;
    if (this.prisma.isConnected && this.prisma.contactMessage) {
      try {
        await this.prisma.contactMessage.create({
          data: { name: dto.name, email: dto.email, message: dto.message },
        });
        savedToDb = true;
      } catch (e) {
        this.logger.warn(`Gagal menyimpan ke database: ${(e as Error).message}`);
      }
    }

    // 2. Kirim email. Tanpa SMTP atau saat gagal, JANGAN melapor berhasil.
    if (!this.transporter || !this.smtpUser) {
      throw new ServiceUnavailableException(
        'Server email belum dikonfigurasi (SMTP_USER / SMTP_PASS).',
      );
    }

    try {
      const safeName = escapeHtml(dto.name);
      const safeEmail = escapeHtml(dto.email);
      const safeMessage = escapeHtml(dto.message).replace(/\n/g, '<br />');

      await this.transporter.sendMail({
        from: `"Portfolio Contact Form" <${this.smtpUser}>`,
        to: this.targetEmail,
        replyTo: `"${dto.name.replace(/["\r\n]/g, '')}" <${dto.email}>`,
        subject: `Portfolio Message from ${dto.name.replace(/[\r\n]/g, ' ')}`,
        text: `Name: ${dto.name}\nEmail: ${dto.email}\n\nMessage:\n${dto.message}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #111;">
            <h2>New Portfolio Message</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <p><strong>Message:</strong></p>
            <blockquote style="background: #f4f4f5; padding: 12px; border-left: 4px solid #f59e0b; margin: 0;">
              ${safeMessage}
            </blockquote>
          </div>
        `,
      });
    } catch (err) {
      this.logger.error(`Gagal mengirim email ke ${this.targetEmail}: ${(err as Error).message}`);
      throw new ServiceUnavailableException('Email gagal dikirim. Coba lagi nanti.');
    }

    this.logger.log(`Email terkirim ke ${this.targetEmail}`);
    return {
      success: true,
      message: 'Pesan terkirim! Terima kasih, saya akan segera membalas.',
      data: { emailSent: true, savedToDb },
    };
  }
}
