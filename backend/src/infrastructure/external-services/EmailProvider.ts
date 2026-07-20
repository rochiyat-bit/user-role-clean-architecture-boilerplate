/**
 * Email Provider Implementation
 * Handles email sending using Nodemailer
 */

import nodemailer, { Transporter } from 'nodemailer';

export interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
}

export interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  attachments?: any[];
}

export class EmailProvider {
  private transporter: Transporter;

  constructor(private readonly config: EmailConfig) {
    this.transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    });
  }

  async sendEmail(options: EmailOptions): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: this.config.from,
        to: Array.isArray(options.to) ? options.to.join(', ') : options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
        attachments: options.attachments,
      });
    } catch (error) {
      console.error('Email sending failed:', error);
      throw new Error('Failed to send email');
    }
  }

  async sendWelcomeEmail(to: string, name: string, tempPassword: string): Promise<void> {
    await this.sendEmail({
      to,
      subject: 'Welcome to RBAC System',
      html: `
        <h1>Welcome ${name}!</h1>
        <p>Your account has been created successfully.</p>
        <p>Your temporary password is: <strong>${tempPassword}</strong></p>
        <p>Please login and change your password immediately.</p>
      `,
    });
  }

  async sendRoleAssignmentEmail(to: string, name: string, roleName: string): Promise<void> {
    await this.sendEmail({
      to,
      subject: 'Role Assignment Update',
      html: `
        <h1>Hello ${name}!</h1>
        <p>Your role has been updated to: <strong>${roleName}</strong></p>
        <p>Your permissions may have changed. Please review your access rights.</p>
      `,
    });
  }

  async sendPasswordResetEmail(to: string, name: string, resetToken: string): Promise<void> {
    await this.sendEmail({
      to,
      subject: 'Password Reset Request',
      html: `
        <h1>Hello ${name}!</h1>
        <p>You have requested to reset your password.</p>
        <p>Your reset token is: <strong>${resetToken}</strong></p>
        <p>This token will expire in 1 hour.</p>
      `,
    });
  }
}
