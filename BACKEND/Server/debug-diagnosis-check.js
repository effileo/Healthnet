
import prisma from "./lib/prisma.js";

async function main() {
    const upi = "P14B5EE3B";

    console.log(`Checking diagnoses for patient UPI: ${upi}`);

    const patient = await prisma.patient.findUnique({
        where: { upi },
    });

    if (!patient) {
        console.log("Patient NOT FOUND.");
        return;
    }

    const diagnoses = await prisma.diagnosis.findMany({
        where: { patientId: patient.id }
    });

    console.log(`Diagnoses Found: ${diagnoses.length}`);
    diagnoses.forEach(d => {
        console.log(`- [${d.id}] ${d.disease_name} (Created: ${d.createdAt})`);
    });
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
