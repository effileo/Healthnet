
import { listDoctors, getDoctorById, getDoctorStats, getMyPatients, updateDoctorProfile } from "../../Services/doctor.js";

export async function getDoctorStatsController(req, res) {
    try {
        const stats = await getDoctorStats(req.user.id);
        res.json({ success: true, stats });
    } catch (err) {
        console.error("Error fetching doctor stats:", err);
        res.status(500).json({ success: false, message: err.message });
    }
}

export async function getMyPatientsController(req, res) {
    try {
        const patients = await getMyPatients(req.user.id);
        res.json({ success: true, patients });
    } catch (err) {
        console.error("Error fetching doctor patients:", err);
        res.status(500).json({ success: false, message: err.message });
    }
}

// GET /api/doctors
export async function listDoctorsController(req, res) {
    try {

        const { page = 1, limit = 20, search = "" } = req.query;
        const facilityId = req.facilityId;

        const doctors = await listDoctors(Number(page), Number(limit), search, facilityId);
        res.json({ success: true, doctors });
    } catch (err) {
        console.error("Error listing doctors:", err);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}


// GET /api/doctors/:id
export async function getDoctorController(req, res) {
    try {
        const { id } = req.params;
        const doctor = await getDoctorById(id);
        if (!doctor) {
            return res.status(404).json({ success: false, message: "Doctor not found" });
        }
        res.json({ success: true, doctor });
    } catch (err) {
        console.error("Error fetching doctor:", err);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export async function updateDoctorProfileController(req, res) {
    try {
        const { firstName, lastName, specialization, licenseNo, bio } = req.body;
        const updatedProfile = await updateDoctorProfile(req.user.id, {
            firstName,
            lastName,
            specialization,
            licenseNo,
            bio
        });
        res.json({ success: true, profile: updatedProfile });
    } catch (err) {
        console.error("Error updating doctor profile:", err);
        res.status(500).json({ success: false, message: err.message });
    }
}