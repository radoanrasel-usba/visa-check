import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), '.data');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface StoredPasscodes {
  adminSalt: string;
  adminHash: string;
  superAdminSalt: string;
  superAdminHash: string;
  claimedAt: string;
}

function hashPasscode(passcode: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function safeEqualStrings(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function verifyScryptPasscode(passcode: string, salt: string, expectedHash: string): boolean {
  const derived = crypto.scryptSync(passcode, salt, 64);
  const expectedBuf = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, expectedBuf);
}

function readStoredPasscodes(): StoredPasscodes | null {
  try {
    if (!fs.existsSync(AUTH_FILE)) {
      return null;
    }
    const raw = fs.readFileSync(AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoredPasscodes;
    if (parsed.adminHash && parsed.adminSalt && parsed.superAdminHash && parsed.superAdminSalt) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function getEnvPasscodes(): { admin: string; superAdmin: string } | null {
  const admin = (process.env.ADMIN_PASSCODE || '').trim();
  const superAdmin = (process.env.SUPER_ADMIN_PASSCODE || '').trim();
  if (admin && superAdmin) {
    return { admin, superAdmin };
  }
  return null;
}

function signToken(payload: { role: 'admin' | 'super_admin'; staffName: string; usbaId: string }): string {
  const body = {
    role: payload.role,
    staffName: payload.staffName,
    usbaId: payload.usbaId,
    exp: Date.now() + 12 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(body), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): { role: 'admin' | 'super_admin'; staffName: string; usbaId: string; exp: number } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  if (!safeEqualStrings(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role: 'admin' | 'super_admin';
      staffName: string;
      usbaId: string;
      exp: number;
    };
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/auth/admin-status', (_req, res) => {
    const envCodes = getEnvPasscodes();
    if (envCodes) {
      res.json({ configured: true, mode: 'env' });
      return;
    }
    const stored = readStoredPasscodes();
    if (stored) {
      res.json({ configured: true, mode: 'claimed' });
      return;
    }
    res.json({ configured: false, mode: 'unconfigured' });
  });

  app.post('/api/auth/claim-passcodes', (req, res) => {
    if (getEnvPasscodes() || readStoredPasscodes()) {
      res.status(409).json({ error: 'Admin passcodes are already configured.' });
      return;
    }
    const body = req.body as { adminPasscode?: unknown; superAdminPasscode?: unknown };
    if (typeof body?.adminPasscode !== 'string' || typeof body?.superAdminPasscode !== 'string') {
      res.status(400).json({ error: 'Invalid passcode format.' });
      return;
    }
    const adminPasscode = body.adminPasscode.trim();
    const superAdminPasscode = body.superAdminPasscode.trim();
    if (adminPasscode.length < 4 || adminPasscode.length > 64 || superAdminPasscode.length < 4 || superAdminPasscode.length > 64) {
      res.status(400).json({ error: 'Passcodes must be between 4 and 64 characters.' });
      return;
    }
    if (adminPasscode === superAdminPasscode) {
      res.status(400).json({ error: 'Admin and Super Admin passcodes must be different.' });
      return;
    }

    const adminHashed = hashPasscode(adminPasscode);
    const superHashed = hashPasscode(superAdminPasscode);
    const record: StoredPasscodes = {
      adminSalt: adminHashed.salt,
      adminHash: adminHashed.hash,
      superAdminSalt: superHashed.salt,
      superAdminHash: superHashed.hash,
      claimedAt: new Date().toISOString(),
    };

    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(AUTH_FILE, JSON.stringify(record, null, 2), { mode: 0o600 });
    res.json({ ok: true });
  });

  app.post('/api/auth/verify-passcode', (req, res) => {
    const body = req.body as { passcode?: unknown; staffName?: unknown; usbaId?: unknown };
    if (
      typeof body?.passcode !== 'string' ||
      typeof body?.staffName !== 'string' ||
      typeof body?.usbaId !== 'string'
    ) {
      res.status(400).json({ error: 'Missing required credentials.' });
      return;
    }

    const passcode = body.passcode.trim();
    const staffName = body.staffName.trim().slice(0, 120);
    const usbaId = body.usbaId.trim().slice(0, 40);

    if (!passcode || passcode.length > 64 || !staffName || !usbaId) {
      res.status(400).json({ error: 'Invalid input.' });
      return;
    }

    const envCodes = getEnvPasscodes();
    if (envCodes) {
      if (safeEqualStrings(passcode, envCodes.superAdmin)) {
        const token = signToken({ role: 'super_admin', staffName, usbaId });
        res.json({ ok: true, role: 'super_admin', token });
        return;
      }
      if (safeEqualStrings(passcode, envCodes.admin)) {
        const token = signToken({ role: 'admin', staffName, usbaId });
        res.json({ ok: true, role: 'admin', token });
        return;
      }
      res.status(401).json({ error: 'Invalid passcode.' });
      return;
    }

    const stored = readStoredPasscodes();
    if (!stored) {
      res.status(412).json({ error: 'Passcodes not yet configured.', needsClaim: true });
      return;
    }

    if (verifyScryptPasscode(passcode, stored.superAdminSalt, stored.superAdminHash)) {
      const token = signToken({ role: 'super_admin', staffName, usbaId });
      res.json({ ok: true, role: 'super_admin', token });
      return;
    }
    if (verifyScryptPasscode(passcode, stored.adminSalt, stored.adminHash)) {
      const token = signToken({ role: 'admin', staffName, usbaId });
      res.json({ ok: true, role: 'admin', token });
      return;
    }

    res.status(401).json({ error: 'Invalid passcode.' });
  });

  app.get('/api/auth/session', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const verified = token ? verifyToken(token) : null;
    if (!verified) {
      res.status(401).json({ valid: false });
      return;
    }
    res.json({
      valid: true,
      role: verified.role,
      staffName: verified.staffName,
      usbaId: verified.usbaId,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`US-Bangla Airlines Visa Manual server listening on port ${PORT}`);
  });
}

startServer();
