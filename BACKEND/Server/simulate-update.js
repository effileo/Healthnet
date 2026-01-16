import { PrismaClient } from './generated/prisma/index.js';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function simulateUpdate(uname, oldPass, newPass) {
    console.log(`Simulating update for ${uname}`);

    const user = await prisma.user.findUnique({ where: { userName: uname } });
    if (!user) {
        console.log('User not found');
        return;
    }

    console.log('Old hash:', user.passwordHash);

    const isMatch = await bcrypt.compare(oldPass, user.passwordHash);
    console.log(`Old password matches hash: ${isMatch}`);

    if (isMatch) {
        const newHash = await bcrypt.hash(newPass, 12);
        await prisma.user.update({
            where: { id: user.id },
            data: { passwordHash: newHash }
        });
        console.log('Updated hash in DB.');

        const updatedUser = await prisma.user.findUnique({ where: { id: user.id } });
        console.log('New hash in DB:', updatedUser.passwordHash);

        console.log('Checking if old pass still works...');
        const oldWorks = await bcrypt.compare(oldPass, updatedUser.passwordHash);
        console.log(`Old password works: ${oldWorks}`);

        console.log('Checking if new pass works...');
        const newWorks = await bcrypt.compare(newPass, updatedUser.passwordHash);
        console.log(`New password works: ${newWorks}`);
    }
}

const uname = 'P1JTM5661';
const oldPass = 'HealthNet@2024!';
const newPass = 'NewSecurePass@2025';

simulateUpdate(uname, oldPass, newPass).finally(() => prisma.$disconnect());
