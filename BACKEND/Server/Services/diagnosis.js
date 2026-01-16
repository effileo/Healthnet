import prisma from "../lib/prisma.js";
import validateAssignment from "../lib/checkIfAssigned.js"



// 1. Create  we should   infer the facility id

export async function createDiagnosis({
  patientId,
  userId,
  symptoms,
  disease_name,
  medications,
  suggestions,
  conclusion,
  severity,
}) {
  const doctor = await prisma.doctor.findUnique({
    where: { userId: Number(userId) }
  });

  if (!doctor) {
    throw new Error("Unauthorized: User is not a doctor");
  }

  // Resolve patient ID (could be UPI or integer ID)
  let resolvedPatientId;
  if (typeof patientId === 'string' && patientId.startsWith('P')) {
    // It's a UPI, resolve to ID
    const patient = await prisma.patient.findUnique({
      where: { upi: patientId },
      select: { id: true }
    });
    if (!patient) throw new Error("Patient not found");
    resolvedPatientId = patient.id;
  } else {
    resolvedPatientId = Number(patientId);
  }

  const assignment = await validateAssignment(doctor.id, resolvedPatientId);

  return prisma.diagnosis.create({
    data: {
      symptoms,
      disease_name,
      medications,
      suggestions,
      conclusion,
      severity: severity || "MILD",
      emergencyVisibilty: false,

      patient: {
        connect: { id: resolvedPatientId }
      },
      doctor: {
        connect: { id: doctor.id }
      },
      facility: {
        connect: {
          id: assignment.facilityId
        }
      }
    }
  });
}


// 2. Get All Diagnoses for a Patient
export async function getPatientDiagnoses({ patientId, user }) {
  console.log('[getPatientDiagnoses] Called with:', { patientId, userId: user?.id, userRole: user?.role });

  // For patients, ensure they're only accessing their own data
  if (user.role === "PATIENT") {
    console.log('[getPatientDiagnoses] Patient role detected, fetching patient record...');
    // Fetch the patient record to get the patient.id
    const patient = await prisma.patient.findUnique({
      where: { userId: Number(user.id) },
      select: { id: true, upi: true }
    });

    console.log('[getPatientDiagnoses] Patient found:', patient);

    if (!patient || patient.id !== Number(patientId)) {
      console.error('[getPatientDiagnoses] Authorization failed:', { patient, requestedId: patientId });
      throw new Error("Unauthorized: Patients can only view their own diagnoses");
    }
  }

  // For doctors, validate assignment
  if (user.role === "DOCTOR") {
    console.log('[getPatientDiagnoses] Doctor role detected, validating assignment...');
    const doctor = await prisma.doctor.findUnique({ where: { userId: Number(user.id) } });
    if (!doctor) throw new Error("Unauthorized: User is not a doctor");

    await validateAssignment(doctor.id, patientId);
  }

  console.log('[getPatientDiagnoses] Fetching diagnoses for patientId:', patientId);
  const diagnoses = await prisma.diagnosis.findMany({
    where: { patientId: Number(patientId) },
    include: {
      patient: { include: { user: true } },
      doctor: { include: { user: true } },
      facility: true,
    },
  });

  console.log(`[getPatientDiagnoses] Found ${diagnoses.length} diagnoses`);
  return diagnoses;
}

// 3. Get Single Diagnosis by ID
export async function getDiagnosisById({ id, user }) {
  const diagnosis = await prisma.diagnosis.findUnique({
    where: { id: Number(id) },
    include: {
      patient: { include: { user: true } },
      doctor: { include: { user: true } },
      facility: true
    },
  });

  if (!diagnosis) throw new Error("Diagnosis not found");

  if (user.role === "PATIENT" && diagnosis.patient.userId !== user.id) {
    throw new Error("Unauthorized");
  }

  if (user.role === "DOCTOR") {
    const doctor = await prisma.doctor.findUnique({ where: { userId: Number(user.id) } });
    if (!doctor) throw new Error("Unauthorized: User is not a doctor");
    await validateAssignment(doctor.id, diagnosis.patientId);
  }

  return diagnosis;
}



export async function updateDiagnosis({ id, user, data }) {
  // 1️ Find diagnosis
  const diagnosis = await prisma.diagnosis.findUnique({
    where: { id: Number(id) }
  });

  if (!diagnosis) {
    throw new Error("Diagnosis not found");
  }

  // 2️ Ensure user is doctor
  if (user.role !== "DOCTOR") {
    throw new Error("Unauthorized: Only doctors can update diagnoses");
  }

  const doctor = await prisma.doctor.findUnique({
    where: { userId: Number(user.id) }
  });

  if (!doctor) {
    throw new Error("Unauthorized: User is not a doctor");
  }

  // 3️ Ensure same doctor
  if (diagnosis.doctorId !== doctor.id) {
    throw new Error("Unauthorized: Only the original doctor can update this");
  }

  // 4️ Validate doctor ↔ patient assignment
  await validateAssignment(doctor.id, diagnosis.patientId);

  // 5 Update diagnosis
  return prisma.diagnosis.update({
    where: { id: Number(id) },
    data
  });
}



// 5. Delete Diagnosis
export async function deleteDiagnosis({ id, user }) {
  console.log(`[DEBUG] deleteDiagnosis called for ID: ${id} by User: ${user.id}`);

  // 1. Find diagnosis
  const diagnosis = await prisma.diagnosis.findUnique({
    where: { id: Number(id) }
  });

  if (!diagnosis) {
    console.error(`[DEBUG] Diagnosis ${id} not found`);
    throw new Error("Diagnosis not found");
  }

  // 2. Ensure user is a doctor
  if (user.role !== "DOCTOR") {
    console.error(`[DEBUG] User ${user.id} has incorrect role: ${user.role}`);
    throw new Error("Unauthorized: Only doctors can delete diagnoses");
  }

  const doctor = await prisma.doctor.findUnique({
    where: { userId: Number(user.id) }
  });

  if (!doctor) {
    console.error(`[DEBUG] Doctor record not found for user ${user.id}`);
    throw new Error("Unauthorized: User is not a doctor");
  }

  console.log(`[DEBUG] Comparing ownership - Diagnosis.doctorId: ${diagnosis.doctorId}, Current Doctor.id: ${doctor.id}`);

  // 3. Ensure this doctor created the diagnosis
  // Use Number() to ensure type matches and avoid strict equality quirks
  if (Number(diagnosis.doctorId) !== Number(doctor.id)) {
    console.error(`[DEBUG] Ownership mismatch for Diagnosis ${id}`);
    throw new Error("Unauthorized: Only the doctor who created this diagnosis can delete it");
  }

  // 4. Validate assignment (optional, but good security practice)
  await validateAssignment(doctor.id, diagnosis.patientId);

  // 5. Delete the diagnosis
  console.log(`[DEBUG] Deleting diagnosis ${id}...`);
  return prisma.diagnosis.delete({
    where: { id: Number(id) }
  });
}

// diagnoses.service.js

export async function toggleEmergencyVisibility({ id, user }) {
  //  Find diagnosis
  const diagnosis = await prisma.diagnosis.findUnique({
    where: { id: Number(id) }
  });

  if (!diagnosis) {
    throw new Error("Diagnosis not found");
  }


  return prisma.diagnosis.update({
    where: { id: diagnosis.id },
    data: {
      emergencyVisibilty: !diagnosis.emergencyVisibilty
    }
  });
}

export async function getCriticalDiagnoses({ user }) {
  const { id, role } = user;
  if (role !== "DOCTOR") throw new Error("Only doctors can view critical diagnoses");

  return prisma.diagnosis.findMany({
    where: {
      doctor: { userId: id },
      severity: "CRITICAL"
    },
    include: {
      patient: { include: { user: true } }
    }
  });
}

export async function getMyDiagnoses({ userId }) {
  console.log(`[diagnosis.service] getMyDiagnoses called for userId: ${userId}`);

  const doctor = await prisma.doctor.findUnique({
    where: { userId: Number(userId) }
  });

  if (!doctor) throw new Error("Doctor profile not found");

  return prisma.diagnosis.findMany({
    where: {
      doctorId: doctor.id
    },
    include: {
      patient: { include: { user: true } },
      facility: true
    },
    orderBy: { createdAt: 'desc' }
  });
}
