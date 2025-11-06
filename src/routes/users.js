import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { auth, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', auth(), requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  const users = await prisma.user.findMany({ select: { id: true, email: true, name: true, role: true, createdAt: true } });
  res.json(users);
});

router.post('/', auth(), requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  const { email, name, role } = req.body;
  const user = await prisma.user.create({ data: { email, name, role: role || 'STAFF', passwordHash: '$2a$10$placeholderplaceholderplaceholderpl' } });
  res.json(user);
});

export default router;
