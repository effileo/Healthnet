import prisma from "./lib/prisma.js";

async function main() {
    const patients = await prisma.patient.findMany({
        include: { user: true }
    });
    patients.forEach(p => {
        console.log(`UPI: ${p.upi}, Name: ${p.user.firstName} ${p.user.lastName}`);
    });
    await prisma.$disconnect();
}
main();
