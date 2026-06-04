import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

const connectionString = process.env['DATABASE_URL'] || 'mysql://root:password@localhost:3306/admin_db';
const adapter = new PrismaMariaDb(connectionString);

export const prisma = new PrismaClient({ adapter });
