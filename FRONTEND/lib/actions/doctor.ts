"use server"

import api from "@/lib/api"
import { Appointment, Diagnosis, LabResult } from "@/lib/types"
import { cookies } from "next/headers"

async function getAuthHeaders() {
    const cookieStore = await cookies()
    const token = cookieStore.get("healthnet_token")?.value
    return {
        headers: {
            Authorization: token ? "Bearer " + token : "",
        }
    }
}

export async function getDoctorStats() {
    const config = await getAuthHeaders()
    const { data } = await api.get('stats', config) // Corrected to match server mounting (/api/v1/stats under doctorRoute)
    return data.stats
}

export async function getTodayAppointments(): Promise<Appointment[]> {
    const config = await getAuthHeaders()
    // Backend route: /api/v1/today (mounted via appointmentRoute)
    const { data } = await api.get('today', config)
    return data.data
}

export async function getPendingLabResults(): Promise<LabResult[]> {
    const config = await getAuthHeaders()
    // Backend route: /api/v1/pending (mounted via labRoute)
    const { data } = await api.get('pending', config)
    return data.data
}

export async function getCriticalDiagnoses(): Promise<Diagnosis[]> {
    const config = await getAuthHeaders()
    // Backend route: /api/v1/critical (mounted via diagnosisRoute)
    const { data } = await api.get('critical', config)
    return data.data
}

export async function getMyPatients() {
    const config = await getAuthHeaders()
    const { data } = await api.get('my-patients', config)
    return data.patients
}

export async function getMe() {
    const config = await getAuthHeaders()
    const { data } = await api.get('me', config)
    return data.profile
}
