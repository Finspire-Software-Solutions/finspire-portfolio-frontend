import { prisma } from './src/prisma';

async function main() {
  try {
    await prisma.user.delete({ where: { id: 7 } });
    console.log('Deleted duplicate user id 7');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
