import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
    const patient = await prisma.patient.findUnique({
        where: { upi: 'P1JTM5661' },
        include: { user: true }
    });
    console.log(JSON.stringify(patient, null, 2));
}
main().finally(() => prisma.$disconnect());
