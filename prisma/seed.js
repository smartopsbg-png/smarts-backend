import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@smartops.local' },
    update: {},
    create: { email: 'admin@smartops.local', name: 'Admin', passwordHash: password, role: 'ADMIN' }
  });
  await prisma.user.upsert({
    where: { email: 'manager@smartops.local' },
    update: {},
    create: { email: 'manager@smartops.local', name: 'Manager', passwordHash: password, role: 'MANAGER' }
  });
  await prisma.user.upsert({
    where: { email: 'staff@smartops.local' },
    update: {},
    create: { email: 'staff@smartops.local', name: 'Staff', passwordHash: password, role: 'STAFF' }
  });

  const hasTemplate = await prisma.checklistTemplate.findFirst();
  if (!hasTemplate) {
    await prisma.checklistTemplate.create({
      data: {
        title: 'Station Setup - FOH',
        items: {
          create: [
            { label: 'Bar counter clean', required: true, order: 1 },
            { label: 'Glasswasher on', required: true, order: 2 },
            { label: 'Station photo uploaded', required: false, order: 3 }
          ]
        }
      }
    });
  }
  console.log('Seeded users and template');
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
