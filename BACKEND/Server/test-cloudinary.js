import { v2 as cloudinary } from 'cloudinary';
import 'dotenv/config';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET,
});

console.log('Checking Cloudinary Config...');
console.log('Cloud Name:', process.env.CLOUDINARY_NAME ? 'SET' : 'MISSING');
console.log('API Key:', process.env.CLOUDINARY_KEY ? 'SET' : 'MISSING');
console.log('API Secret:', process.env.CLOUDINARY_SECRET ? 'SET' : 'MISSING');

async function testUpload() {
    try {
        console.log('Attempting verify with ping...');
        const result = await cloudinary.api.ping();
        console.log('Cloudinary Ping Success:', result);
    } catch (error) {
        console.error('Cloudinary Connect Failed:', error);
    }
}

testUpload();
