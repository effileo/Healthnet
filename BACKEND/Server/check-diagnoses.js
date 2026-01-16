import prisma from "./lib/prisma.js";

async function checkDiagnoses() {
    try {
        const diagnoses = await prisma.diagnosis.findMany({
            where: { patientId: 4 },
            include: {
                doctor: { include: { user: true } },
                facility: true
            }
        });

        console.log(`Diagnoses for Patient 4 (Habtewold Degefe): ${diagnoses.length}`);
        diagnoses.forEach(d => {
            console.log(`- ID: ${d.id}, Disease: ${d.disease_name}, Doctor: ${d.doctor.user.firstName} ${d.doctor.user.lastName} (ID: ${d.doctorId})`);
        });
    } catch (error) {
        console.error("Error checking diagnoses:", error);
    } finally {
        await prisma.$disconnect();
    }
}

checkDiagnoses();
