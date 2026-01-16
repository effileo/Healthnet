"use server"

import api from "@/lib/api"
import { PatientUser as Patient, Appointment, LabResult, Diagnosis, EmergencyInfo } from "@/lib/types"
import { cookies } from "next/headers"
import { revalidatePath } from "next/cache"

async function getAuthHeaders() {
    const cookieStore = await cookies()
    const token = cookieStore.get("healthnet_token")?.value
    return {
        headers: {
            Authorization: token ? "Bearer " + token : "",
        }
    }
}

export async function getPatientProfile(patientId: string): Promise<Patient> {
    const config = await getAuthHeaders()
    const { data } = await api.get(`patients/${patientId}`, config)
    return data.patient
}

export async function getPatientAppointments(patientId: string): Promise<Appointment[]> {
    const config = await getAuthHeaders()
    const { data } = await api.get(`patients/${patientId}/appointments`, config)
    return data // backend returns array directly in my new controller
}

export async function getPatientLabResults(patientId: string): Promise<LabResult[]> {
    const config = await getAuthHeaders()
    const { data } = await api.get(`patients/${patientId}/lab-results`, config)
    return data // backend returns array directly in my new controller
}

export async function getPatientDiagnoses(patientId: string): Promise<Diagnosis[]> {
    const config = await getAuthHeaders()
    const { data } = await api.get(`patients/${patientId}/diagnoses`, config)
    return data // backend returns array directly in my new controller
}

export async function getPatientEmergencyInfo(patientId: string): Promise<EmergencyInfo | null> {
    try {
        const config = await getAuthHeaders()
        const { data } = await api.get(`patients/${patientId}/emergency-info`, config)
        return data
    } catch (error: any) {
        if (error.response && error.response.status === 404) {
            return null
        }
        throw error
    }
}
export async function getDiagnosisById(id: string): Promise<Diagnosis> {
    const config = await getAuthHeaders()
    const { data } = await api.get(`diagnosis/${id}`, config)
    return data
}

export async function updateUserProfile(userId: string, info: any): Promise<any> {
    const config = await getAuthHeaders()
    const { data } = await api.patch(`users/${userId}/profile`, info, config)

    revalidatePath(`/patient/profile`)
    revalidatePath(`/patient`)

    return data
}

export async function getEmergencyInfoPublic(token: string) {
    // This is a public endpoint, no auth headers needed
    const { data } = await api.get(`emergency/scan/${token}`)
    return data.data
}

export async function updatePatientEmergencyInfo(patientId: string, info: any): Promise<any> {
    const config = await getAuthHeaders()
    const { data } = await api.put(`patients/${patientId}`, info, config)

    // Invalidate caches for all paths that display patient emergency data
    revalidatePath(`/patient/emergency-info`)
    revalidatePath(`/patient/qr-code`)
    revalidatePath(`/emergency/${patientId}`)
    revalidatePath(`/patient`)

    return data
}
