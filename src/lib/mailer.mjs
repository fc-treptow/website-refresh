// @ts-check
// Versand über das Google-Workspace-Konto noreply@ (SMTP mit App-Passwort).
import nodemailer from 'nodemailer';

export const mailUser = () => process.env.SMTP_USER || 'noreply@fc-treptow.de';

export function transport() {
  if (process.env.MAIL_DRY_RUN === '1') return nodemailer.createTransport({ jsonTransport: true });
  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) throw new Error('SMTP_USER oder SMTP_PASS fehlt');
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s/g, '') },
  });
}
