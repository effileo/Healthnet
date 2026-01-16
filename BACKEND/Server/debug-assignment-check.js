
import prisma from "./lib/prisma.js";

async function main() {
    const upi = "P14B5EE3B";

    console.log(`Checking patient with UPI: ${upi}`);

    const patient = await prisma.patient.findUnique({
        where: { upi },
        include: { assignments: { include: { doctor: { include: { user: true } } } } }
    });

    if (!patient) {
        console.log("Patient NOT FOUND.");
        return;
    }

    console.log(`Patient ID: ${patient.id}, Name: ${patient.user?.firstName || 'N/A'}`);
    console.log(`Assignments Found: ${patient.assignments.length}`);

    if (patient.assignments.length === 0) {
        console.log("WARNING: NO ACTIVE ASSIGNMENTS. Doctor cannot view this patient.");
    } else {
        patient.assignments.forEach(a => {
            console.log(`- Assigned to Dr. ${a.doctor.user.firstName} ${a.doctor.user.lastName} (Status: ${a.status})`);
        });
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
