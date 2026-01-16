import prisma from "./lib/prisma.js";
import { generateQrToken } from "./lib/generateToken.js";

async function backfill() {
    const patients = await prisma.patient.findMany({
        where: { qrToken: null }
    });

    console.log(`Found ${patients.length} patients missing tokens.`);

    for (const patient of patients) {
        const token = generateQrToken();
        await prisma.patient.update({
            where: { id: patient.id },
            data: { qrToken: token }
        });
        console.log(`Backfilled token for UPI: ${patient.upi}`);
    }
}

backfill().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
