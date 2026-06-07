import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

const adapter = new PrismaMariaDb({
  host: '13.233.67.104',
  port: 3306,
  user: 'finspire',
  password: 'finspire@1234',
  database: 'finspire',
  connectionLimit: 5
});

export const prisma = new PrismaClient({ adapter });
