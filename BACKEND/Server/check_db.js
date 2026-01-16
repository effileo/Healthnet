
import { PrismaClient } from './generated/prisma/index.js';

const prisma = new PrismaClient();

async function main() {
    try {
        const users = await prisma.user.findMany();
        console.log("--- EXISTING USERS IN DB ---");
        console.log(JSON.stringify(users, null, 2));
        console.log("----------------------------");
    } catch (e) {
        console.error("Error connecting to DB:", e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
