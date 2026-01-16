


import express from "express";

// import upload from "../../../middleware/upload.js";
import { storage } from "../../../config/local-storage.js";
import multer from 'multer';
import { roleMiddleware } from '../../../middleware/roleMiddleware.js';
import path from "path";
import {
  uploadLabResultController,
  getPatientLabResultsController,
  getPatientLabResultsByIdController,
  getPendingLabResultsController,
  getMyUploadsController
} from "./labresults.controller.js";
import { requireAuth } from "../../../middleware/requireAuth.js";

const router = express.Router();



const upload = multer({ storage });
router.use(requireAuth);
router.post("/labResult", requireAuth, roleMiddleware(["DOCTOR"]), upload.single('filePath'), uploadLabResultController);
router.get("/labResult/patient/:patientId", requireAuth, roleMiddleware(["DOCTOR", "PATIENT"]), getPatientLabResultsController);
router.get("/pending", requireAuth, roleMiddleware("DOCTOR"), getPendingLabResultsController);
router.get("/my-uploads", requireAuth, getMyUploadsController);
router.get("/labResult/:id", requireAuth, roleMiddleware(["DOCTOR", "PATIENT"]), getPatientLabResultsByIdController);


export default router;


