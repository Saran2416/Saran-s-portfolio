import { afterEach, describe, expect, it, vi } from 'vitest';
import { MAX_FALLBACK_CONTACTS, type ContactPayload } from './fallback-store';

const entry = (i: number): ContactPayload => ({
  name: `Person ${i}`,
  email: `person${i}@example.com`,
  message: `Message number ${i}`,
  createdAt: new Date(Date.UTC(2026, 0, 1, 0, 0, i)).toISOString(),
});

/** The store holds module state, so each test gets a fresh copy. */
async function loadStore() {
  vi.resetModules();
  return import('./fallback-store');
}

afterEach(() => {
  vi.resetModules();
});

describe('fallback store', () => {
  it('returns entries newest first', async () => {
    const { addFallbackContact, getFallbackContacts } = await loadStore();
    addFallbackContact(entry(1));
    addFallbackContact(entry(2));

    const all = getFallbackContacts();
    expect(all).toHaveLength(2);
    expect(all[0].name).toBe('Person 2');
    expect(all[1].name).toBe('Person 1');
  });

  it('hands out a snapshot, not the live buffer', async () => {
    const { addFallbackContact, getFallbackContacts } = await loadStore();
    addFallbackContact(entry(1));

    const snapshot = getFallbackContacts();
    snapshot.push(entry(99));

    expect(getFallbackContacts()).toHaveLength(1);
  });

  it('caps the buffer, keeping the newest entries', async () => {
    const { addFallbackContact, getFallbackContacts } = await loadStore();
    const total = MAX_FALLBACK_CONTACTS + 50;
    for (let i = 0; i < total; i++) {
      addFallbackContact(entry(i));
    }

    const all = getFallbackContacts();
    expect(all).toHaveLength(MAX_FALLBACK_CONTACTS);
    expect(all[0].name).toBe(`Person ${total - 1}`);
    expect(all[MAX_FALLBACK_CONTACTS - 1].name).toBe(`Person ${total - MAX_FALLBACK_CONTACTS}`);
  });
});