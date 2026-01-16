import prisma from "./lib/prisma.js";

async function checkAppointmentsDetailed() {
    const appointments = await prisma.appointment.findMany({
        where: { patientId: 4 },
        include: {
            doctor: { include: { user: true } }
        }
    });

    const now = new Date();
    console.log(`\nCurrent time: ${now.toISOString()}`);
    console.log(`Current time local: ${now.toString()}\n`);

    console.log(`=== APPOINTMENTS FOR PATIENT 4 ===\n`);

    appointments.forEach((app, idx) => {
        const appDate = new Date(app.date);
        const isFuture = appDate >= now;

        console.log(`\n--- Appointment ${idx + 1} ---`);
        console.log(`Database date value: ${app.date}`);
        console.log(`Parsed as Date: ${appDate.toISOString()}`);
        console.log(`Parsed local: ${appDate.toString()}`);
        console.log(`Status: "${app.status}"`);
        console.log(`Is future? ${isFuture}`);
        console.log(`Difference in days: ${Math.ceil((appDate - now) / (1000 * 60 * 60 * 24))}`);
    });

    await prisma.$disconnect();
}

checkAppointmentsDetailed().catch(console.error);
