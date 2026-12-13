import { Injectable, Logger } from '@nestjs/common';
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
  private readonly targetEmail = process.env.CONTACT_EMAIL || 'irfanazhat@gmail.com';
  private transporter: nodemailer.Transporter | null = null;

  constructor(private prisma: PrismaService) {
    const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

    if (smtpUser && smtpPass) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });
    }
  }

  async create(dto: CreateContactDto) {
    this.logger.log(`Received contact message from ${dto.name} (${dto.email}) for ${this.targetEmail}`);

    // Try sending email via nodemailer if SMTP credentials exist
    let emailSent = false;
    const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;

    if (this.transporter && smtpUser) {
      try {
        const safeName = escapeHtml(dto.name);
        const safeEmail = escapeHtml(dto.email);
        const safeMessage = escapeHtml(dto.message).replace(/\n/g, '<br />');

        await this.transporter.sendMail({
          from: `"Portfolio Contact Form" <${smtpUser}>`,
          to: this.targetEmail,
          replyTo: dto.email,
          subject: `Portfolio Message from ${dto.name}`,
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
        emailSent = true;
        this.logger.log(`Email successfully dispatched to ${this.targetEmail}`);
      } catch (err) {
        this.logger.error(`Failed to send email to ${this.targetEmail}: ${(err as Error).message}`);
      }
    } else {
      this.logger.log(`SMTP credentials not configured in environment. Message formatted for ${this.targetEmail}.`);
    }

    // Save to database if connected
    let savedToDb = false;
    if (this.prisma.isConnected && this.prisma.contactMessage) {
      try {
        await this.prisma.contactMessage.create({
          data: {
            name: dto.name,
            email: dto.email,
            message: dto.message,
          },
        });
        savedToDb = true;
      } catch (e) {
        // Fall through
      }
    }

    return {
      success: true,
      message: emailSent
        ? `Message sent to ${this.targetEmail}!`
        : `Message received and queued for ${this.targetEmail}!`,
      data: {
        ...dto,
        targetEmail: this.targetEmail,
        savedToDb,
        emailSent,
      },
    };
  }
}
