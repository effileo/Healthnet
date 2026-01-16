import { PrismaClient } from './generated/prisma/index.js';
const prisma = new PrismaClient();

async function main() {
    const users = await prisma.user.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
            doctor: true,
            patient: true
        }
    });
    console.log(JSON.stringify(users, null, 2));
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
