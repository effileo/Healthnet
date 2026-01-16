import prisma from "./lib/prisma.js";

async function checkPatients() {
    console.log("\n=== ALL PATIENTS IN DATABASE ===");

    const patients = await prisma.patient.findMany({
        include: {
            user: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    email: true,
                    userName: true
                }
            },
            _count: {
                select: {
                    diagnoses: true,
                    labResults: true,
                    appointments: true
                }
            }
        }
    });

    patients.forEach(p => {
        console.log(`\n--- Patient ID: ${p.id} ---`);
        console.log(`UPI: ${p.upi}`);
        console.log(`Name: ${p.user.firstName} ${p.user.lastName}`);
        console.log(`UserName: ${p.user.userName}`);
        console.log(`User ID: ${p.user.id}`);
        console.log(`Email: ${p.user.email}`);
        console.log(`Diagnoses: ${p._count.diagnoses}`);
        console.log(`Lab Results: ${p._count.labResults}`);
        console.log(`Appointments: ${p._count.appointments}`);
    });

    // Find Habtewold specifically
    console.log("\n\n=== SEARCHING FOR HABTEWOLD ===");
    const habtewold = await prisma.patient.findMany({
        where: {
            user: {
                OR: [
                    { firstName: { contains: "Habtewold", mode: "insensitive" } },
                    { lastName: { contains: "degefe", mode: "insensitive" } }
                ]
            }
        },
        include: {
            user: true,
            diagnoses: true,
            labResults: true,
            appointments: true
        }
    });

    if (habtewold.length > 0) {
        habtewold.forEach(h => {
            console.log(`\nFound: ${h.user.firstName} ${h.user.lastName}`);
            console.log(`Patient ID: ${h.id}, UPI: ${h.upi}`);
            console.log(`Has ${h.diagnoses.length} diagnoses`);
            console.log(`Has ${h.labResults.length} lab results`);
            console.log(`Has ${h.appointments.length} appointments`);
        });
    } else {
        console.log("❌ No patient found with name containing 'Habtewold' or 'degefe'");
    }

    await prisma.$disconnect();
}

checkPatients().catch(console.error);
