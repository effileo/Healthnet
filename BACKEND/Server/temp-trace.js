import { PrismaClient } from './generated/prisma/index.js';
const prisma = new PrismaClient();

async function main() {
    try {
        const user = await prisma.user.findUnique({
            where: { id: 11 },
            include: { patient: { select: { id: true, upi: true, userId: true, qrToken: true } } }
        });
        console.log("User 11 Data:");
        if (user) {
            console.log(`ID: ${user.id}`);
            console.log(`Role: ${user.role}`);
            if (user.patient) {
                console.log(`Patient ID: ${user.patient.id}`);
                console.log(`Patient UPI: ${user.patient.upi}`);
                console.log(`Token: ${user.patient.qrToken}`);
            }
        }
    } catch (e) {
        console.error(e);
    }
}

main().finally(() => prisma.$disconnect());
