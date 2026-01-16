import bcrypt from 'bcrypt';

async function test() {
    const hash = '$2b$10$Bc8P1ZmeQA17lXPaolTVYu7A0B.4/MXck5Fq5voT7xvQE9GngG0N6';
    const passes = ['HealthNet@2024!', 'password', '12345678', 'admin'];

    for (const p of passes) {
        const match = await bcrypt.compare(p, hash);
        console.log(`Password "${p}" match: ${match}`);
    }
}

test();
