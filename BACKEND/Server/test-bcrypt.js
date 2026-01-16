import bcrypt from 'bcrypt';

async function test() {
    const pass1 = 'OldPass123!';
    const pass2 = 'NewPass456!';

    const hash1 = await bcrypt.hash(pass1, 10);
    console.log('Pass1:', pass1);
    console.log('Hash1:', hash1);

    console.log('Compare New against Hash1:', await bcrypt.compare(pass2, hash1));
    console.log('Compare Old against Hash1:', await bcrypt.compare(pass1, hash1));

    const hash2 = await bcrypt.hash(pass2, 10);
    console.log('\nPass2:', pass2);
    console.log('Hash2:', hash2);

    console.log('Compare Old against Hash2:', await bcrypt.compare(pass1, hash2));
    console.log('Compare New against Hash2:', await bcrypt.compare(pass2, hash2));
}

test();
