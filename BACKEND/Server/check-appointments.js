import prisma from "./lib/prisma.js";

async function checkAppointments() {
    const appointments = await prisma.appointment.findMany({
        where: { patientId: 4 }, // PWFU5415 is patient ID 4
        include: {
            doctor: {
                include: { user: true }
            }
        }
    });

    console.log("\n=== APPOINTMENTS FOR PATIENT 4 (PWFU5415) ===");
    console.log(`Found ${appointments.length} appointments\n`);

    appointments.forEach((app, idx) => {
        console.log(`--- Appointment ${idx + 1} ---`);
        console.log(`ID: ${app.id}`);
        console.log(`Date: ${app.date}`);
        console.log(`Start Time: ${app.startTime}`);
        console.log(`Status: ${app.status}`);
        console.log(`Reason: ${app.reason}`);
        console.log(`Doctor: ${app.doctor?.user?.firstName} ${app.doctor?.user?.lastName}`);
        console.log(`Is future date? ${new Date(app.date) >= new Date()}`);
        console.log(`Status uppercase: ${app.status?.toUpperCase()}`);
        console.log("");
    });

    await prisma.$disconnect();
}

checkAppointments().catch(console.error);
