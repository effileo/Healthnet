// controllers/patientController.js
import { listPatients, getPatientById, updatePatient } from "../../Services/patient.js";
import { getMyAppointments } from "../../Services/appointment.js";
import { getPatientLabResults } from "../../Services/labResult.js";
import { getPatientDiagnoses } from "../../Services/diagnosis.js";
import prisma from "../../lib/prisma.js";
import checkIfAssigned from "../../lib/checkIfAssigned.js";
import fs from "fs";

function logDebug(msg) {
  const line = `[${new Date().toISOString()}] ${msg}\n`;
  fs.appendFileSync("debug_patient.log", line);
  console.log(msg);
}

async function resolvePatientId(identifier) {
  logDebug(`Resolving patient identifier: "${identifier}" (type: ${typeof identifier})`);
  const isUpi = typeof identifier === 'string' && identifier.startsWith('P');
  if (isUpi) {
    logDebug(`Detected UPI: ${identifier}`);
    const patient = await prisma.patient.findUnique({ where: { upi: identifier }, select: { id: true } });
    if (patient) {
      logDebug(`Resolved UPI ${identifier} to ID ${patient.id}`);
      return patient.id;
    } else {
      logDebug(`UPI ${identifier} not found in database`);
      return null;
    }
  }
  const idNum = Number(identifier);
  logDebug(`Detected internal ID: ${idNum}`);
  return idNum;
}

// handle the listing of patiens based on filter 
export async function listPatientsController(req, res) {
  try {
    const { page = 1, limit = 20, search = "" } = req.query;
    const patients = await listPatients(Number(page), Number(limit), search);
    res.json({ success: true, patients });
  } catch (err) {
    console.error("Error listing patients:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
}

//  handle detailed info of simgle user by its id
export async function getPatientController(req, res) {

  try {
    if (!req.user) {
      return res.status(401).json({ message: "not authorized" })
    }

    const { id } = req.params;
    logDebug(`Fetching patient data for identifier: ${id}`);
    const patient = await getPatientById(id, req.user);

    if (!patient) {
      logDebug(`Patient not found for identifier: ${id}`);
      return res.status(404).json({ success: false, message: "Patient not found" });
    }
    logDebug(`Patient found: ${patient.id}`);
    res.json({ success: true, patient });
  } catch (err) {
    logDebug(`Error fetching patient (${req.params.id}): ${err.message}`);
    console.error("Error fetching patient:", err);
    res.status(500).json({ success: false, message: err.message || "Internal server error" });
  }
}

// handle updating patients data 
export async function updatePatientController(req, res) {
  try {
    const { id } = req.params;
    const patientData = req.body;

    const resolvedId = await resolvePatientId(id);
    if (!resolvedId) return res.status(404).json({ message: "Patient not found" });

    // Permission check: Admin or the patient themselves
    const userRole = req.user.role?.toUpperCase();
    const userId = req.user.id;
    const jwtPatientId = req.user.patientId;

    logDebug(`[Auth Trace] Role: ${userRole}, UserID: ${userId}, JWTPatientID: ${jwtPatientId}, Target: ${resolvedId}`);

    let isSelf = false;
    let patientRecord = null;

    if (userRole === "PATIENT") {
      patientRecord = await prisma.patient.findUnique({
        where: { id: resolvedId },
        select: { id: true, userId: true }
      });

      logDebug(`[Auth Trace] DB Patient Record: ${JSON.stringify(patientRecord)}`);

      // Check if the user owns this patient record via userId
      if (patientRecord && patientRecord.userId) {
        isSelf = String(patientRecord.userId) === String(userId);
      }

      // Fallback: Check if the patientId in JWT matches the target ID
      if (!isSelf && jwtPatientId) {
        isSelf = String(jwtPatientId) === String(resolvedId);
      }

      logDebug(`[Auth Trace] isSelf determined as: ${isSelf}`);
    }

    if (userRole !== "ADMIN" && !isSelf) {
      logDebug(`[Auth Trace] 403 Forbidden - Role: ${userRole}, isSelf: ${isSelf}`);
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this profile",
        debug: {
          userRole,
          isSelf,
          userId,
          jwtPatientId,
          targetPatientId: resolvedId,
          recordUserId: patientRecord?.userId
        }
      });
    }

    const updated = await updatePatient(resolvedId, patientData);
    res.json({ success: true, patient: updated });
  } catch (err) {
    console.error("Error updating patient:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
}

export async function getPatientAppointmentsController(req, res) {
  try {
    const { id } = req.params;
    const resolvedId = await resolvePatientId(id);
    if (!resolvedId) {
      logDebug(`Appointment fetch failed: Could not resolve ID for ${id}`);
      return res.status(404).json({ message: "Patient not found" });
    }

    const appointments = await prisma.appointment.findMany({
      where: { patientId: resolvedId },
      include: { doctor: { include: { user: true } }, facility: true },
      orderBy: { startTime: 'asc' }
    });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getPatientLabResultsController(req, res) {
  try {
    const { id } = req.params;
    const resolvedId = await resolvePatientId(id);
    if (!resolvedId) {
      logDebug(`Lab result fetch failed: Could not resolve ID for ${id}`);
      return res.status(404).json({ message: "Patient not found" });
    }

    logDebug(`Fetching lab results for patient ID: ${resolvedId}`);
    const results = await getPatientLabResults({ patientId: resolvedId, user: req.user });
    logDebug(`Found ${results.length} lab results for patient ID: ${resolvedId}`);
    res.json(results);
  } catch (error) {
    logDebug(`Error fetching lab results for patient ${req.params.id}: ${error.message}`);
    console.error("Error in getPatientLabResultsController:", error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getPatientDiagnosesController(req, res) {
  try {
    const { id } = req.params;
    console.log('[Controller] getPatientDiagnosesController called for:', id);
    const resolvedId = await resolvePatientId(id);
    if (!resolvedId) return res.status(404).json({ message: "Patient not found" });

    console.log('[Controller] Calling getPatientDiagnoses with:', { resolvedId, userId: req.user?.id });
    const diagnoses = await getPatientDiagnoses({ patientId: resolvedId, user: req.user });
    // Return in format frontend expects
    res.json(diagnoses);
  } catch (error) {
    console.error('[Controller] getPatientDiagnosesController ERROR:', error.message, error.stack);
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getPatientEmergencyInfoController(req, res) {
  try {
    const { id } = req.params;
    const resolvedId = await resolvePatientId(id);
    if (!resolvedId) return res.status(404).json({ message: "Patient not found" });

    const info = await prisma.emergencyInfo.findUnique({
      where: { patientId: resolvedId }
    });
    if (!info) return res.status(404).json({ message: "Not found" });
    res.json(info);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}