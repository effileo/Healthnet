import { z } from "zod"

// User roles for RBAC
export type UserRole = "admin" | "doctor" | "patient"
export type AppointmentStatus = "upcoming" | "completed" | "cancelled" | "rescheduled" | "SCHEDULED" | "COMPLETED" | "CANCELLED" | "CONFIRMED" | "NO_SHOW"
export type LabResultStatus = "normal" | "abnormal" | "critical" | "pending"
export type TestPriority = "stat" | "urgent" | "routine"
export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-"

// --- Zod Schemas ---

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "doctor", "patient"] as const, {
    required_error: "Please select a role",
  }),
  rememberMe: z.boolean().optional(),
})

export type LoginInput = z.infer<typeof loginSchema>

// --- Interface Definitions ---

export interface BaseUser {
  id: string
  firstName: string
  lastName: string
  name?: string // For backward compatibility
  email: string
  phone: string
  role: UserRole
  isActive: boolean
  createdAt: string | Date
  lastLogin?: string | Date
}

export interface AdminUser extends BaseUser {
  role: "admin"
  permissions: string[]
  facilityIds: string[]
}

export interface DoctorUser extends BaseUser {
  role: "doctor"
  specialization: string
  licenseNumber: string
  facilityId: string
  assignedPatients: number
}

export interface PatientUser extends BaseUser {
  role: "patient"
  dateOfBirth: string | Date
  bloodType: BloodType
  upi: string // Unique Patient Identifier
  qrCode: string
  qrToken?: string
  assignedDoctorId?: string
  assignments?: {
    id: number
    doctorId: number
    doctor: {
      specialization: string | null
      licenseNo: string | null
      bio: string | null
      user: {
        firstName: string
        lastName: string
      }
    }
  }[]
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  emergencyInfo?: {
    bloodType: string
    chronicDiseases: string
    emergencyContactName: string
    emergencyContactPhone: string
    emergencyContactRelation: string
    medicalDirectives?: string
  }
  allergies?: {
    id: number
    allergey: string
    severity: string
  }[]
}

export type User = AdminUser | DoctorUser | PatientUser

export interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  startDate: string | Date
  endDate?: string | Date
  prescribedBy: string
}

export interface Diagnosis {
  id: string
  patientId: string
  doctorId: string
  date: string | Date
  condition: string
  severity: "mild" | "moderate" | "severe" | "critical"
  notes: string
  treatment: string
  medications: Medication[]
  doctor?: {
    user: {
      firstName: string
      lastName: string
    }
  }
}

export interface LabResult {
  id: string
  patientId: string
  doctorId?: string
  facilityId?: string
  createdById?: string
  filePath: string
  resultType: string
  status: LabResultStatus
  createdAt: string | Date
  patient?: {
    id: number
    upi: string
    user: {
      firstName: string
      lastName: string
    }
  }
  doctor?: {
    id: number
    user: {
      firstName: string
      lastName: string
    }
  }
}

export interface Appointment {
  id: string
  patientId: string
  doctorId: string
  date: string | Date
  time: string
  startTime: string | Date
  endTime: string | Date
  reason: string
  status: AppointmentStatus
  notes?: string
  createdAt: string | Date
  doctor?: {
    id: number
    specialization?: string
    user: {
      firstName: string
      lastName: string
    }
  }
  patient?: {
    id: number
    upi: string
    user: {
      firstName: string
      lastName: string
      email: string
    }
  }
}

export interface EmergencyInfo {
  patientId: string
  bloodType: BloodType
  allergies: string[]
  chronicConditions: string[]
  currentMedications: Medication[]
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  lastUpdated: string | Date
  criticalNotes?: string
}

export interface Facility {
  id: string
  name: string
  type: "hospital" | "clinic" | "health_center" | "health_post"
  region: string
  city: string
  address: string
  phone: string
  email: string
  totalDoctors: number
  isActive: boolean
}

// Stats for dashboards
export interface SystemStats {
  totalPatients: number
  activeDoctors: number
  facilities: number
  newRegistrationsToday: number
  activeSessions: number
  emergencyAccessesToday: number
  trends: {
    patients: { value: number; isPositive: boolean }
    doctors: { value: number; isPositive: boolean }
  }
}
