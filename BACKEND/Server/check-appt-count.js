import prisma from "./lib/prisma.js";

async function check() {
    const patientId = 4;
    const all = await prisma.appointment.findMany({ where: { patientId } });
    const scheduled = all.filter(a => a.status === 'SCHEDULED');

    console.log(`TOTAL_APPOINTMENTS: ${all.length}`);
    console.log(`SCHEDULED_APPOINTMENTS: ${scheduled.length}`);

    all.forEach(a => {
        console.log(`- ID: ${a.id}, Status: ${a.status}, Reason: ${a.reason}`);
    });

    await prisma.$disconnect();
}

check();
