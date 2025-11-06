import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { auth, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/templates', auth(), async (req, res) => {
  const list = await prisma.checklistTemplate.findMany({ include: { items: true } });
  res.json(list);
});

router.post('/templates', auth(), requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  const { title, items } = req.body;
  const template = await prisma.checklistTemplate.create({
    data: {
      title,
      items: { create: (items || []).map(i => ({ label: i.label, required: !!i.required, order: i.order || 0 })) }
    },
    include: { items: true }
  });
  res.json(template);
});

router.post('/submit', auth(), async (req, res) => {
  const { templateId, answers, note } = req.body;
  const run = await prisma.checklistRun.create({
    data: {
      templateId,
      userId: req.user.id,
      note,
      answers: answers || {}
    }
  });
  res.json(run);
});

router.get('/runs', auth(), async (req, res) => {
  const runs = await prisma.checklistRun.findMany({ include: { template: true, user: { select: { id: true, name: true, email: true } } }, orderBy: { createdAt: 'desc' } });
  res.json(runs);
});

export default router;
