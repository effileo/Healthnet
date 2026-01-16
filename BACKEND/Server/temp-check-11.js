import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const user = await prisma.user.findUnique({
        where: { id: 11 },
        include: { patient: true, doctor: true }
    });
    console.log('User 11:', JSON.stringify(user, null, 2));
}

main().finally(() => prisma.$disconnect());
