// the service level is the  here we are going to define functions  that are going to actually talk to the database 

// so we will implement the following function and more that as the need arises  the cotroler is goin to  use the services we  have defined here


//   # getMyFullRecord(patientId), 
// getPatientForDoctor(doctorId, patientId) → joins diagnoses + labs


//  and more 

import prisma from "../lib/prisma.js";
import checkIfAssigned from "../lib/checkIfAssigned.js";

// List patients with pagination + search
export async function listPatients(page = 1, limit = 20, search = "") {
  const skip = (page - 1) * limit;

  //  allow searching by username

  return prisma.patient.findMany({
    skip,
    take: limit,
    where: search
      ? {
        OR: [
          { user: { firstName: { contains: search, mode: "insensitive" } } },
          { user: { lastName: { contains: search, mode: "insensitive" } } },
          { user: { email: { contains: search, mode: "insensitive" } } },
          { upi: { contains: search, mode: "insensitive" } },
        ],
      }
      : {},
    include: {
      user: true
    },
  });
}

// Get patient details


export async function getPatientById(id, user) {
  try {
    const isUpi = typeof id === 'string' && id.startsWith('P');
    const where = isUpi ? { upi: id } : { id: Number(id) };

    const patient = await prisma.patient.findUnique({
      where,
      include: {
        user: true,
        emergencyInfo: true,
        allergies: true,
        assignments: {
          include: {
            doctor: {
              include: {
                user: true // To get First/Last Name
              }
            }
          }
        }
      },
    });

    if (!patient) return null;

    // Case-insensitive role check
    const userRole = user.role ? user.role.toUpperCase() : "";

    if (userRole === "DOCTOR") {
      // Get doctor's internal ID from user ID
      const doctor = await prisma.doctor.findUnique({
        where: { userId: Number(user.id) },
        select: { id: true }
      });

      if (!doctor) {
        console.error(`[check] Doctor not found for user ID: ${user.id}`);
        // For debugging, we can skip assignment check if doctor is missing but user has DOCTOR role
        // or just throw a more specific error
        throw new Error(`Doctor profile not found for user ${user.id}`);
      }

      await checkIfAssigned(doctor.id, patient.id);
    }

    return patient;
  } catch (err) {
    console.error(`[getPatientById Error] ${err.message}`);
    throw err
  }
}



// Update patient information (Admin only)

export async function updatePatient(id, patientData) {
  return prisma.patient.update({
    where: { id: Number(id) },
    data: {

      dob: patientData.dob ? new Date(patientData.dob) : undefined,
      gender: patientData.gender,
      address: patientData.address,
      insuranceStatus: patientData.insuranceStatus,

      // Handle Emergency Info nested upsert
      emergencyInfo: patientData.emergencyInfo
        ? {
          upsert: {
            create: {
              bloodType: patientData.emergencyInfo.bloodType,
              chronicDiseases: patientData.emergencyInfo.chronicDiseases,
              emergencyContactName: patientData.emergencyInfo.emergencyContactName,
              emergencyContactPhone: patientData.emergencyInfo.emergencyContactPhone,
              emergencyContactRelation: patientData.emergencyInfo.emergencyContactRelation,
            },
            update: {
              bloodType: patientData.emergencyInfo.bloodType,
              chronicDiseases: patientData.emergencyInfo.chronicDiseases,
              emergencyContactName: patientData.emergencyInfo.emergencyContactName,
              emergencyContactPhone: patientData.emergencyInfo.emergencyContactPhone,
              emergencyContactRelation: patientData.emergencyInfo.emergencyContactRelation,
            },
          },
        }
        : undefined,

      // Handle Allergies - simpler approach: delete all and re-create for this demo
      // In a real app, you'd want to be more surgical
      allergies: patientData.allergies ? {
        deleteMany: {},
        create: patientData.allergies.map(a => ({
          allergey: a,
          severity: "MILD", // Defaulting for simple form
        }))
      } : undefined,
    },
    include: {
      user: true,
      emergencyInfo: true,
      allergies: true,
    },
  });
}


// implement how to add    the imergency inforamtion      to the patinrt  and  allergy 
