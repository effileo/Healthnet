import prisma from "../lib/prisma.js";
import validateAssignment from "../lib/checkIfAssigned.js";

export async function createLabResult({ patientId, userId, filePath, resultType }) {
  console.log(`[createLabResult] Called with: patientId=${patientId}, userId=${userId}, resultType=${resultType}`);
  // Resolve user info (uploader)
  const uploader = await prisma.user.findUnique({
    where: { id: Number(userId) },
    include: { doctor: true }
  });

  if (!uploader) throw new Error("Uploader user not found");

  // Resolve patient ID (could be UPI or integer ID)
  let resolvedPatientId;
  const isUpi = typeof patientId === 'string' && patientId.startsWith('P');
  if (isUpi) {
    console.log(`[createLabResult] Resolving UPI: ${patientId}`);
    const patient = await prisma.patient.findUnique({
      where: { upi: patientId },
      select: { id: true }
    });
    if (!patient) throw new Error("Patient with this UPI not found");
    resolvedPatientId = patient.id;
    console.log(`[createLabResult] Resolved UPI ${patientId} to ID ${resolvedPatientId}`);
  } else {
    resolvedPatientId = Number(patientId);
  }

  // Resolve Doctor and Facility via assignment
  let doctorId = uploader.doctor?.id || null;
  let facilityId;

  console.log(`[createLabResult] Finding active assignment for patient ID: ${resolvedPatientId}`);
  const assignment = await prisma.assignment.findFirst({
    where: {
      patientId: resolvedPatientId,
      status: "ACTIVE"
    },
    orderBy: { assignedDate: "desc" }
  });

  if (!assignment) {
    console.error(`[createLabResult] No active assignment for patient ID: ${resolvedPatientId}`);
    throw new Error("No active assignment found for this patient. Cannot link lab result to a facility.");
  }

  facilityId = assignment.facilityId;
  if (!doctorId) doctorId = assignment.doctorId;
  console.log(`[createLabResult] Using doctorId: ${doctorId}, facilityId: ${facilityId}`);

  return prisma.labResult.create({
    data: {
      patientId: resolvedPatientId,
      doctorId: doctorId,
      facilityId: facilityId,
      createdById: uploader.id,
      filePath,
      resultType,
      status: "PENDING"
    },
  });
}

export async function getPatientLabResults({ patientId, user }) {
  const pId = Number(patientId);
  if (!Number.isInteger(pId)) {
    throw new Error("Invalid patientId");
  }

  if (user.role === "PATIENT") {
    const patient = await prisma.patient.findUnique({
      where: { userId: user.id },
      select: { id: true },
    });

    if (!patient || patient.id !== pId) {
      throw new Error("Forbidden: You can only view your own lab results");
    }
  }

  if (user.role === "DOCTOR") {
    const doctor = await prisma.doctor.findUnique({
      where: { userId: user.id },
      select: { id: true },
    });

    if (!doctor) {
      throw new Error("Unauthorized: Doctor profile not found");
    }

    await validateAssignment(doctor.id, pId);
  }



  console.log(`[getPatientLabResults] Querying lab results for patient ID: ${pId}`);
  try {
    const results = await prisma.labResult.findMany({
      where: { patientId: pId },
      include: {
        doctor: { include: { user: true } },
        createdBy: true,
        facility: true,
      },
      orderBy: { createdAt: "desc" },
    });
    console.log(`[getPatientLabResults] Successfully found ${results.length} results`);
    return results;
  } catch (error) {
    console.error(`[getPatientLabResults] Prisma Error:`, error);
    throw error;
  }
}

export async function getLabResultById({ id, user }) {
  const labResultId = Number(id);
  if (!Number.isInteger(labResultId)) {
    throw new Error("Invalid lab result ID");
  }

  const result = await prisma.labResult.findUnique({
    where: { id: labResultId },
    include: {
      patient: true,
    },
  });

  if (!result) {
    throw new Error("Lab result not found");
  }


  if (user.role === "PATIENT") {
    const patient = await prisma.patient.findUnique({
      where: { userId: user.id },
      select: { id: true },
    });

    if (!patient || patient.id !== result.patientId) {
      throw new Error("Forbidden");
    }
  }


  if (user.role === "DOCTOR") {
    const doctor = await prisma.doctor.findUnique({
      where: { userId: user.id },
      select: { id: true },
    });

    if (!doctor) {
      throw new Error("Unauthorized");
    }

    await validateAssignment(doctor.id, result.patientId);
  }


  if (user.role === "ADMIN") {
    return result;
  }


  if (!["PATIENT", "DOCTOR", "ADMIN"].includes(user.role)) {
    throw new Error("Forbidden");
  }

  return result;
}



export async function getPendingLabResults({ user }) {
  const { id, role } = user;
  if (role !== "DOCTOR") throw new Error("Only doctors can view pending labs");

  const doctor = await prisma.doctor.findUnique({
    where: { userId: id }
  });

  if (!doctor) throw new Error("Doctor profile not found");

  return prisma.labResult.findMany({
    where: {
      doctorId: doctor.id,
      status: "PENDING"
    },
    include: {
      patient: { include: { user: true } },
      facility: true
    }
  });
}

export async function getMyUploads({ userId }) {
  return prisma.labResult.findMany({
    where: { createdById: Number(userId) },
    include: {
      patient: { include: { user: true } },
      facility: true
    },
    orderBy: { createdAt: "desc" }
  });
}
