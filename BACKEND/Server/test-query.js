import prisma from "./lib/prisma.js";

async function testQuery() {
    const id = "PWFU5415";
    const patients = await prisma.patient.findMany({
        where: {
            OR: [
                { upi: id },
                { upi: { contains: id } }
            ]
        }
    });
    console.log(`Found ${patients.length} patients for query "${id}"`);
    patients.forEach(p => {
        console.log(`ID: ${p.id}, UPI: "${p.upi}" [${Buffer.from(p.upi || '').toString('hex')}]`);
    });
}

testQuery().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
