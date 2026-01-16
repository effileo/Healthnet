import prisma from "./lib/prisma.js";

async function debugAssignment() {
    try {
        const doctor = await prisma.doctor.findFirst({
            where: {
                user: {
                    firstName: "Haile",
                    lastName: "Kebede"
                }
            },
            include: { user: true }
        });

        if (!doctor) {
            console.log("Haile Kebede doctor not found");
        } else {
            console.log("Doctor Found:", { id: doctor.id, userId: doctor.userId, name: `${doctor.user.firstName} ${doctor.user.lastName}` });
        }

        const patient = await prisma.patient.findFirst({
            where: {
                user: {
                    firstName: "Habtewold",
                    lastName: "Degefe"
                }
            },
            include: { user: true }
        });

        if (!patient) {
            console.log("Habtewold Degefe patient not found");
        } else {
            console.log("Patient Found:", { id: patient.id, upi: patient.upi, name: `${patient.user.firstName} ${patient.user.lastName}` });
        }

        if (doctor && patient) {
            const assignments = await prisma.assignment.findMany({
                where: {
                    patientId: patient.id,
                    doctorId: doctor.id
                }
            });
            console.log("Assignments between them:", assignments);
        }
    } catch (error) {
        console.error("Error debugging:", error);
    } finally {
        await prisma.$disconnect();
    }
}

debugAssignment();
