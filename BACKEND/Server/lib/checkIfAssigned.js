import prisma from "./prisma.js";
import fs from "fs";

function logDebug(msg) {
  const line = `[${new Date().toISOString()}] [checkIfAssigned] ${msg}\n`;
  fs.appendFileSync("debug_patient.log", line);
  console.log(msg);
}

export default async function checkIfAssigned(doctorId, patientId) {
  logDebug(`Called with: doctorId=${doctorId}, patientId=${patientId}`);

  if (!patientId || !doctorId) {
    const errorMsg = `Missing parameters: doctorId=${doctorId}, patientId=${patientId}`;
    logDebug(errorMsg);
    throw new Error(errorMsg);
  }

  const numericPatientId = Number(patientId);
  if (isNaN(numericPatientId)) {
    const errorMsg = `Invalid patientId: ${patientId} cannot be converted to number`;
    logDebug(errorMsg);
    throw new Error(errorMsg);
  }

  const assignment = await prisma.assignment.findFirst({
    where: {
      patientId: numericPatientId,
      doctorId: Number(doctorId),
      status: "ACTIVE",
    },
  });

  if (!assignment) {
    const errorMsg = `Unauthorized: No active assignment between doctor ${doctorId} and patient ${numericPatientId}`;
    logDebug(errorMsg);
    throw new Error(errorMsg);
  }

  logDebug(`Assignment verified for doctor ${doctorId} -> patient ${numericPatientId}`);
  return assignment;
}