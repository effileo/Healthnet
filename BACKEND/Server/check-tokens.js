import prisma from "./lib/prisma.js";

async function check() {
    const patients = await prisma.patient.findMany({
        select: { id: true, upi: true, qrToken: true }
    });
    console.log("Patient Tokens Status:");
    patients.forEach(p => {
        console.log(`UPI: ${p.upi}, Token: ${p.qrToken || 'MISSING'}`);
    });

    const missingCount = patients.filter(p => !p.qrToken).length;
    console.log(`Total missing: ${missingCount}`);
}

check().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
