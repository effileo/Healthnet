// Type definitions for HealthNet application
// These types mirror the expected backend API structure

export type UserRole = "admin" | "doctor" | "patient" | "lab_technician"
export type AppointmentStatus = "upcoming" | "completed" | "cancelled" | "rescheduled"
export type LabResultStatus = "normal" | "abnormal" | "critical" | "pending"
export type TestPriority = "stat" | "urgent" | "routine"
export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-"

// User Types
export interface BaseUser {
    id: string
    firstName: string
    lastName: string
    email: string
    phone: string
    role: UserRole
    isActive: boolean
    createdAt: string
    lastLogin?: string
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
    dateOfBirth: string
    bloodType: BloodType
    upi: string // Unique Patient Identifier
    qrCode: string
    assignedDoctorId?: string
    emergencyContact: {
        name: string
        phone: string
        relationship: string
    }
}

export interface LabTechnicianUser extends BaseUser {
    role: "lab_technician"
    certificationNumber: string
    facilityId: string
}

export type User = AdminUser | DoctorUser | PatientUser | LabTechnicianUser

// Medical Data Types
export interface Diagnosis {
    id: string
    patientId: string
    doctorId: string
    date: string
    condition: string
    severity: "mild" | "moderate" | "severe" | "critical"
    notes: string
    treatment: string
    medications: Medication[]
}

export interface Medication {
    id: string
    name: string
    dosage: string
    frequency: string
    startDate: string
    endDate?: string
    prescribedBy: string
}

export interface LabResult {
    id: string
    patientId: string
    testType: string
    orderedBy: string // doctor id
    uploadedBy?: string // lab technician id
    status: LabResultStatus
    priority: TestPriority
    orderedDate: string
    completedDate?: string
    results?: {
        value: string
        unit: string
        referenceRange: string
        notes?: string
    }
    fileUrl?: string
}

export interface Appointment {
    id: string
    patientId: string
    doctorId: string
    date: string
    time: string
    reason: string
    status: AppointmentStatus
    notes?: string
    createdAt: string
}

export interface MedicalRecord {
    id: string
    patientId: string
    diagnoses: Diagnosis[]
    labResults: LabResult[]
    appointments: Appointment[]
    allergies: string[]
    chronicConditions: string[]
    vaccinations: Array<{
        name: string
        date: string
        nextDue?: string
    }>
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
    lastUpdated: string
    criticalNotes?: string
}

// System Data Types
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
    totalLabTechs: number
    isActive: boolean
}

export interface AuditLog {
    id: string
    userId: string
    userName: string
    action: string
    resource: string
    resourceId: string
    timestamp: string
    ipAddress: string
    details?: string
}

export interface SystemStats {
    totalPatients: number
    activeDoctors: number
    labTechnicians: number
    facilities: number
    newRegistrationsToday: number
    activeSessions: number
    emergencyAccessesToday: number
    trends: {
        patients: { value: number; isPositive: boolean }
        doctors: { value: number; isPositive: boolean }
    }
}

// API Response Types
export interface ApiResponse<T> {
    success: boolean
    data: T
    message?: string
    timestamp: string
}

export interface PaginatedResponse<T> {
    success: boolean
    data: T[]
    pagination: {
        page: number
        pageSize: number
        total: number
        totalPages: number
    }
    timestamp: string
}
