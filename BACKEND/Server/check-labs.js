import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const labResults = await prisma.labResult.findMany({
        where: { patientId: 4 },
        include: { doctor: { include: { user: true } } }
    });
    console.log(JSON.stringify(labResults, null, 2));
}

main().catch(e => console.error(e)).finally(async () => await prisma.$disconnect());
