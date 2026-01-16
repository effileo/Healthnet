import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const user = await prisma.user.findUnique({
        where: { userName: 'P1JTM5661' },
        select: {
            userName: true,
            passwordHash: true,
            role: true,
            patient: true
        }
    });
    console.log('User found:', JSON.stringify(user, null, 2));

    // Also check if we can validate the password
    const bcrypt = await import('bcrypt');
    if (user?.passwordHash) {
        const isValid = await bcrypt.compare('HealthNet@2024!', user.passwordHash);
        console.log('\nPassword "HealthNet@2024!" is valid:', isValid);
    }
}

main().finally(() => prisma.$disconnect());
