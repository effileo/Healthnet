import prisma from "./lib/prisma.js";

async function checkPatient() {
    const patient = await prisma.patient.findFirst({
        where: {
            user: {
                firstName: {
                    contains: "Habtewold",
                    mode: "insensitive"
                }
            }
        },
        include: {
            user: true
        }
    });

    if (patient) {
        console.log("Patient found:");
        console.log(`  ID: ${patient.id}`);
        console.log(`  UPI: "${patient.upi}"`);
        console.log(`  Name: ${patient.user.firstName} ${patient.user.lastName}`);
        console.log(`  UPI length: ${patient.upi ? patient.upi.length : 0}`);
        console.log(`  UPI charCodes: ${patient.upi ? Array.from(patient.upi).map(c => c.charCodeAt(0)).join(',') : ''}`);
    } else {
        console.log("Patient not found!");
    }

    await prisma.$disconnect();
}

checkPatient().catch(console.error);
