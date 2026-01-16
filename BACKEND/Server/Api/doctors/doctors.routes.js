// # GET    /api/v1/doctors/me
// # GET    /api/v1/doctors/my-patients


// routes/doctor.js
import express from "express";
import { listDoctorsController, getDoctorController, getDoctorStatsController, getMyPatientsController, updateDoctorProfileController } from "./doctors.controller.js";
import { requireAuth } from "../../middleware/requireAuth.js";

import { onlyAdmin } from "../../middleware/onlyAdmin.js";



const router = express.Router();
router.get("/doctors", onlyAdmin, listDoctorsController);
router.get("/my-patients", requireAuth, (req, res, next) => {
    if (req.user.role !== "DOCTOR") return res.status(403).json({ message: "Forbidden" });
    next();
}, getMyPatientsController);
router.get("/stats", requireAuth, (req, res, next) => {
    if (req.user.role !== "DOCTOR") return res.status(403).json({ message: "Forbidden" });
    next();
}, getDoctorStatsController);
router.get("/doctors/:id", requireAuth, getDoctorController);

//  EDIT   DOCTOR TABLE 



router.patch("/profile", requireAuth, (req, res, next) => {
    if (req.user.role !== "DOCTOR") return res.status(403).json({ message: "Forbidden" });
    next();
}, updateDoctorProfileController);

export default router;