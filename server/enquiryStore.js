import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'enquiries.json');

/**
 * Simple persistent repository backed by an atomic JSON file.
 * Can be swapped directly with PostgreSQL / Supabase implementations
 * without altering the Express route handlers.
 */
async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

export async function listEnquiries() {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveEnquiry(payload) {
  await ensureStore();
  const enquiries = await listEnquiries();

  const referenceId = `ADM-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomBytes(2)
    .toString('hex')
    .toUpperCase()}`;

  const record = {
    id: crypto.randomUUID(),
    referenceId,
    studentName: payload.studentName,
    parentName: payload.parentName,
    phone: payload.phone,
    email: payload.email,
    grade: payload.grade,
    subject: payload.subject,
    message: payload.message || '',
    source: payload.source || 'website',
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  enquiries.unshift(record);

  // Atomic write via temporary file rename
  const tempFile = `${DATA_FILE}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(enquiries, null, 2), 'utf8');
  await fs.rename(tempFile, DATA_FILE);

  return record;
}
