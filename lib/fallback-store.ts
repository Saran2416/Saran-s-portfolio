/**
 * In-memory buffer for contact submissions that could not be persisted to
 * MongoDB. Deliberately bounded: entries live only for the lifetime of the
 * server instance, and only the newest MAX_FALLBACK_CONTACTS are kept, so a
 * prolonged database outage cannot grow the buffer without limit.
 */

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

export const MAX_FALLBACK_CONTACTS = 100;

const contacts: ContactPayload[] = [];

/** Record a submission, newest first, dropping the oldest beyond the cap. */
export function addFallbackContact(entry: ContactPayload): void {
  contacts.unshift(entry);
  if (contacts.length > MAX_FALLBACK_CONTACTS) {
    contacts.length = MAX_FALLBACK_CONTACTS;
  }
}

/** Snapshot of the buffered submissions, newest first. */
export function getFallbackContacts(): ContactPayload[] {
  return [...contacts];
}