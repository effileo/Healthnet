// services/doctorService.js
import prisma from "../lib/prisma.js";

// List doctors with their associated facilities

// services/doctorService.js


export async function listDoctors(page = 1, limit = 20, search = "", facilityId) {
  const skip = (page - 1) * limit;

  return prisma.doctor.findMany({
    skip,
    take: limit,
    where: {
      doctorFacilities: {
        some: { facilityId: Number(facilityId) },
      },
      ...(search
        ? {
          OR: [
            { user: { firstName: { contains: search, mode: "insensitive" } } },
            { user: { lastName: { contains: search, mode: "insensitive" } } },
            { user: { email: { contains: search, mode: "insensitive" } } },
            { specialization: { contains: search, mode: "insensitive" } },
            { specialization: { contains: search, mode: "insensitive" } },  // SEARCH   USER NAME 

          ],
        }
        : {}),
    },
    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          status: true,
        },
      },
      doctorFacilities: {
        select: {
          facility: {
            select: {
              id: true,
              name: true,
              facilityType: true,
              locationAddress: true,
            },
          },
        },
      },
    },
  });
}



// Get doctor details with facilities  USERNAME 
export async function getDoctorById(id) {
  return prisma.doctor.findUnique({
    where: { id: Number(id) },
    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          role: true,
          status: true,
        },
      },
      doctorFacilities: {
        select: {
          facility: {
            select: {
              id: true,
              name: true,
              facilityType: true,
              locationAddress: true,
              contactPhone: true,
            },
          },
        },
      },
      appointments: true,
      diagnoses: true,
    },
  });
}

export async function getDoctorStats(userId) {
  const doctor = await prisma.doctor.findUnique({
    where: { userId: Number(userId) }
  });

  if (!doctor) throw new Error("Doctor not found");

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [totalPatients, todayAppointments, pendingLabs, criticalAlerts] = await Promise.all([
    prisma.assignment.count({
      where: { doctorId: doctor.id, status: "ACTIVE" }
    }),
    prisma.appointment.count({
      where: {
        doctorId: doctor.id,
        startTime: { gte: today, lt: tomorrow }
      }
    }),
    prisma.labResult.count({
      where: { doctorId: doctor.id, status: "PENDING" }
    }),
    prisma.diagnosis.count({
      where: { doctorId: doctor.id, severity: "CRITICAL" }
    })
  ]);

  return {
    totalPatients,
    todayAppointments,
    pendingLabs,
    criticalAlerts
  };
}

export async function getMyPatients(userId) {
  const doctor = await prisma.doctor.findUnique({
    where: { userId: Number(userId) }
  });

  if (!doctor) throw new Error("Doctor not found");

  const assignments = await prisma.assignment.findMany({
    where: {
      doctorId: doctor.id,
      status: "ACTIVE"
    },
    include: {
      patient: {
        include: {
          user: {
            select: {
              firstName: true,
              lastName: true,
              email: true,
              phone: true,
              status: true
            }
          },
          emergencyInfo: true,
          appointments: {
            orderBy: { startTime: 'desc' },
            take: 1
          }
        }
      }
    }
  });

  return assignments.map(a => {
    const age = a.patient.dob ? Math.floor((Date.now() - new Date(a.patient.dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000)) : null;
    const lastVisit = a.patient.appointments?.[0]?.startTime || null;

    return {
      id: a.patient.id,
      name: `${a.patient.user.firstName} ${a.patient.user.lastName}`,
      upi: a.patient.upi,
      email: a.patient.user.email,
      phone: a.patient.user.phone,
      gender: a.patient.gender,
      age: age,
      bloodType: a.patient.emergencyInfo?.bloodType || 'Unknown',
      lastVisit: lastVisit ? new Date(lastVisit).toISOString() : 'Never',
      dob: a.patient.dob,
      status: 'stable' // Default status for all patients
    };
  });
}

export async function updateDoctorProfile(userId, data) {
  const { firstName, lastName, specialization, licenseNo, bio } = data;

  return prisma.$transaction(async (prisma) => {
    // 1. Update User (Basic Info)
    const updatedUser = await prisma.user.update({
      where: { id: Number(userId) },
      data: {
        firstName,
        lastName
      }
    });

    // 2. Update Doctor (Professional Info)
    const updatedDoctor = await prisma.doctor.update({
      where: { userId: Number(userId) },
      data: {
        specialization,
        licenseNo,
        bio
      }
    });

    return {
      ...updatedDoctor,
      user: updatedUser
    };
  });
}