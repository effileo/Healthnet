const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const apps = await prisma.appointment.findMany({
        where: { patientId: 4 }
    });
    console.log(`Found ${apps.length} appointments`);
    apps.forEach(a => console.log(`ID: ${a.id}, Status: ${a.status}, Reason: ${a.reason}`));
}

main().catch(console.error).finally(() => prisma.$disconnect());
