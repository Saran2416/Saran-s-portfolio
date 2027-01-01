/**
 * Minimal type declarations for the subset of nodemailer this project uses.
 * nodemailer ships no types of its own; if the official @types/nodemailer is
 * ever approved as a dev dependency, delete this file — the real types are a
 * superset.
 */
declare module 'nodemailer' {
  export interface SendMailOptions {
    from?: string;
    to?: string;
    subject?: string;
    html?: string;
    text?: string;
    [key: string]: unknown;
  }

  export interface SentMessageInfo {
    messageId?: string;
    [key: string]: unknown;
  }

  export interface Transporter {
    sendMail(options: SendMailOptions): Promise<SentMessageInfo>;
  }

  export interface TransportOptions {
    host?: string;
    port?: number;
    secure?: boolean;
    auth?: {
      user?: string;
      pass?: string;
    };
    [key: string]: unknown;
  }

  export function createTransport(options: TransportOptions): Transporter;
}