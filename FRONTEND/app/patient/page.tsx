import {
  getPatientProfile,
  getPatientAppointments,
  getPatientLabResults,
  getPatientDiagnoses,
  getPatientEmergencyInfo
} from "@/lib/actions/patient"
import { getMe } from "@/lib/actions/doctor"
import { PatientDashboard } from "@/components/patient/patient-dashboard"
import { redirect } from "next/navigation"

export default async function PatientPage() {
  let profile;
  try {
    profile = await getMe();
  } catch (error) {
    redirect("/login");
  }

  if (!profile || profile.role !== "PATIENT") {
    redirect("/login");
  }

  const patientId = profile.patient?.upi || profile.patient?.id?.toString();

  if (!patientId) {
    redirect("/login");
  }

  // Parallel data fetching for performance
  const [
    patient,
    appointments,
    labResults,
    diagnoses,
    emergencyInfo
  ] = await Promise.all([
    getPatientProfile(patientId),
    getPatientAppointments(patientId),
    getPatientLabResults(patientId),
    getPatientDiagnoses(patientId),
    getPatientEmergencyInfo(patientId)
  ])


  // --- Data Mapping to prevent crashes ---

  // 1. Map Patient Data (construct assignedDoctorId, assignments, emergencyContact)
  // Cast to any because backend returns extra fields (emergencyInfo, allergies) not in PatientUser type
  const rawPatient = patient as any;

  const formattedPatient = {
    ...patient,
    // Extract name from user object
    firstName: rawPatient.user?.firstName || "Patient",
    lastName: rawPatient.user?.lastName || "",
    email: rawPatient.user?.email || "",
    role: "patient" as const,
    // Provide default or mapped values for missing fields
    bloodType: rawPatient.emergencyInfo?.bloodType || "O+", // Fallback
    assignedDoctorId: patient.assignments?.[0]?.doctorId?.toString(),
    emergencyContact: {
      name: rawPatient.emergencyInfo?.emergencyContactName || "Not set",
      phone: rawPatient.emergencyInfo?.emergencyContactPhone || "Not set",
      relationship: rawPatient.emergencyInfo?.emergencyContactRelation || "Not set"
    }
  };

  // 2. Map Emergency Info (add missing arrays)
  const formattedEmergencyInfo = emergencyInfo ? {
    ...emergencyInfo,
    // Backend doesn't have currentMedications yet, provide empty array
    currentMedications: [],
    // Backend returns allergies as separate array attached to patient. Field is 'allergey'
    allergies: rawPatient.allergies ? rawPatient.allergies.map((a: any) => a.allergey) : [],
    // Map backend chronicDiseases string to frontend chronicConditions array
    chronicConditions: (emergencyInfo as any).chronicDiseases ? (emergencyInfo as any).chronicDiseases.split(",").map((s: string) => s.trim()) : [],
  } : null;

  return (
    <PatientDashboard
      patient={formattedPatient}
      appointments={appointments}
      labResults={labResults}
      diagnoses={diagnoses}
      emergencyInfo={formattedEmergencyInfo}
    />
  )
}

