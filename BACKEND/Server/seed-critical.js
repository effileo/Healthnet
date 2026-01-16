import prisma from "./lib/prisma.js";

async function main() {
    console.log("Seeding CRITICAL Diagnosis...");

    // 1. Find the doctor (Dr. Haile Kebede - User 12)
    const doctor = await prisma.doctor.findUnique({
        where: { userId: 12 } // Adjust if User ID is different, but 12 is consistent with logs
    });

    if (!doctor) {
        console.error("Doctor (User 12) not found!");
        return;
    }
    console.log(`Found Doctor ID: ${doctor.id}`);

    // 2. Find the patient (Habtewold Degefe - ID 4)
    const patient = await prisma.patient.findUnique({
        where: { id: 4 }
    });

    if (!patient) {
        console.error("Patient (ID 4) not found!");
        return;
    }
    console.log(`Found Patient ID: ${patient.id}`);

    // 3. Find Facility (Using Facility ID 1 for simplicity)
    const facility = await prisma.facility.findFirst();
    if (!facility) {
        console.error("No facility found!");
        return;
    }

    // 4. Create Critical Diagnosis
    const diagnosis = await prisma.diagnosis.create({
        data: {
            patientId: patient.id,
            doctorId: doctor.id,
            facilityId: facility.id,
            disease_name: "Severe Allergic Reaction",
            symptoms: "Difficulty breathing, swelling of face and throat, rapid heartbeat.",
            medications: "Epinephrine (Adrenaline) auto-injector immediately, Antihistamines (Diphenhydramine).",
            suggestions: "Keep patient under observation for 24 hours. Carry EpiPen at all times.",
            conclusion: "Anaphylaxis triggered by unknown allergen.",
            severity: "CRITICAL",
            emergencyVisibilty: true
        }
    });

    console.log("Created CRITICAL Diagnosis:", diagnosis);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
