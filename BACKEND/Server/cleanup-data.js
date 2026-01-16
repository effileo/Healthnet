import prisma from "./lib/prisma.js";

async function cleanup() {
    const patients = await prisma.patient.findMany();
    console.log(`Checking ${patients.length} patients...`);

    for (const p of patients) {
        const upiClean = p.upi?.trim();
        const tokenClean = p.qrToken?.trim();

        console.log(`UPI: "${p.upi}" [${Buffer.from(p.upi || '').toString('hex')}]`);
        console.log(`Token: "${p.qrToken}" [${Buffer.from(p.qrToken || '').toString('hex')}]`);

        if (upiClean !== p.upi || tokenClean !== p.qrToken) {
            console.log(`-> Updating...`);
            await prisma.patient.update({
                where: { id: p.id },
                data: { upi: upiClean, qrToken: tokenClean }
            });
        }
    }
}

cleanup().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
