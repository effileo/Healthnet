import { PrismaClient } from './generated/prisma/index.js';
const prisma = new PrismaClient();

async function checkUser(uname) {
    const users = await prisma.user.findMany({
        where: { userName: uname },
        select: { id: true, userName: true, passwordHash: true }
    });
    console.log(`Checking userName: ${uname}`);
    console.log(JSON.stringify(users, null, 2));
}

const uname = process.argv[2] || 'P1JTM5661';
checkUser(uname).finally(() => prisma.$disconnect());
