import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const doctor = await prisma.doctor.findFirst({
        where: { user: { firstName: 'Haile', lastName: 'Kebede' } },
        include: { user: true }
    });
    console.log("Doctor found:", JSON.stringify(doctor, null, 2));

    const labs = await prisma.labResult.findMany({
        where: { patientId: 4 },
    });
    console.log("Labs for patient 4:", JSON.stringify(labs, null, 2));
}

main().catch(e => console.error(e)).finally(async () => await prisma.$disconnect());
