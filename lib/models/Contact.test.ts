import { describe, expect, it } from 'vitest';
import Contact from './Contact';

const VALID = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hello there, this is a test message.',
};

describe('Contact model validation', () => {
  it('accepts a valid submission', async () => {
    const doc = new Contact(VALID);
    await expect(doc.validate()).resolves.toBeUndefined();
  });

  it('trims the name and lowercases the email', async () => {
    const doc = new Contact({ ...VALID, name: '  Ada Lovelace  ', email: 'ADA@Example.COM' });
    await doc.validate();
    expect(doc.name).toBe('Ada Lovelace');
    expect(doc.email).toBe('ada@example.com');
  });

  it('requires name, email and message', async () => {
    await expect(new Contact({}).validate()).rejects.toThrow(/please provide a name/i);
    await expect(new Contact({ ...VALID, email: undefined }).validate()).rejects.toThrow(
      /please provide an email/i
    );
    await expect(new Contact({ ...VALID, message: undefined }).validate()).rejects.toThrow(
      /please provide a message/i
    );
  });

  it('rejects a name shorter than 2 characters', async () => {
    await expect(
      new Contact({ ...VALID, name: 'A' }).validate()
    ).rejects.toThrow(/name must be at least 2 characters/i);
  });

  it('rejects an invalid email', async () => {
    await expect(
      new Contact({ ...VALID, email: 'not-an-email' }).validate()
    ).rejects.toThrow(/please provide a valid email/i);
  });

  it('rejects a message shorter than 10 characters', async () => {
    await expect(
      new Contact({ ...VALID, message: 'short' }).validate()
    ).rejects.toThrow(/message must be at least 10 characters/i);
  });

  it('accepts a message of exactly 10 characters', async () => {
    const doc = new Contact({ ...VALID, message: '0123456789' });
    await expect(doc.validate()).resolves.toBeUndefined();
  });
});