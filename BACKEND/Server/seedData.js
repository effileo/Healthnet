import prisma from "./lib/prisma.js"
import bcrypt from "bcrypt"

async function main() {
  console.log("Seeding database...")
  const password = "securePass123!"
  const passwordHash = await bcrypt.hash(password, 10)

  // 1. Create Facility
  const facility = await prisma.facility.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "General Hospital",
      facilityType: "HOSPITAL",
      locationAddress: "123 Main St",
    }
  })
  console.log("Facility created/found:", facility.name)

  // 2. Create Admin (AD-001)
  const adminUser = await prisma.user.upsert({
    where: { userName: "AD-001" },
    update: { passwordHash },
    create: {
      userName: "AD-001",
      firstName: "Super",
      lastName: "Admin",
      email: "admin@healthnet.com",
      passwordHash,
      role: "ADMIN",
    }
  })
  // Link Admin Profile
  await prisma.admin.upsert({
    where: { userId: adminUser.id },
    update: {},
    create: {
      userId: adminUser.id,
      facilityId: facility.id,
      adminLevel: "SUPER_ADMIN"
    }
  })
  console.log("Admin created: AD-001 /", password)

  // 3. Create Doctor (DR-5678)
  const doctorUser = await prisma.user.upsert({
    where: { userName: "DR-5678" },
    update: { passwordHash },
    create: {
      userName: "DR-5678",
      firstName: "John",
      lastName: "Doe",
      email: "doctor@healthnet.com",
      passwordHash,
      role: "DOCTOR",
    }
  })
  // Link Doctor Profile
  await prisma.doctor.upsert({
    where: { userId: doctorUser.id },
    update: {},
    create: {
      userId: doctorUser.id,
      specialization: "Cardiology",
      licenseNo: "LIC-9999",
      doctorId: "DR-5678"
    }
  })
  console.log("Doctor created: DR-5678 /", password)

  // 4. Create Patient (PA-1234)
  const patientUser = await prisma.user.upsert({
    where: { userName: "PA-1234" },
    update: { passwordHash },
    create: {
      userName: "PA-1234",
      firstName: "Jane",
      lastName: "Smith",
      email: "patient@healthnet.com",
      passwordHash,
      role: "PATIENT",
    }
  })
  // Link Patient Profile
  await prisma.patient.upsert({
    where: { userId: patientUser.id },
    update: {},
    create: {
      userId: patientUser.id,
      upi: "UPI-4444",
      gender: "FEMALE",
      dob: new Date("1990-01-01"),
    }
  })
  console.log("Patient created: PA-1234 /", password)

  console.log("Seeding complete!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
