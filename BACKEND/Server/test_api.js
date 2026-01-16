import jwt from "jsonwebtoken";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const secret = process.env.access_secret || "your-secret"; // Need to check .env

async function testApi() {
    const payload = { id: 12, role: "DOCTOR" }; // Haile Kebede
    const token = jwt.sign(payload, secret);

    try {
        const response = await axios.get("http://localhost:8000/api/v1/patients/PWFU5415", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log("Response:", response.data);
    } catch (error) {
        if (error.response) {
            console.log("Error Status:", error.response.status);
            console.log("Error Data:", error.response.data);
        } else {
            console.log("Error:", error.message);
        }
    }
}

testApi();
