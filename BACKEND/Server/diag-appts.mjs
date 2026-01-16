import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const count = await prisma.appointment.count({
        where: { patientId: 4 }
    });
    const apps = await prisma.appointment.findMany({
        where: { patientId: 4 },
        select: { id: true, status: true, startTime: true }
    });
    console.log("TOTAL_COUNT:", count);
    console.log("DETAILS:", JSON.stringify(apps, null, 2));
}

main().catch(e => console.error(e)).finally(async () => await prisma.$disconnect());
