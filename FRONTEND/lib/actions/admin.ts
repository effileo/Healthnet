"use server"

import api from "@/lib/api"
import { SystemStats } from "@/lib/types"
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

export async function getSystemStats(): Promise<any> {
    const config = await getAuthHeaders()
    const { data } = await api.get('/admin/stats', config)
    return data
}

export async function getAuditLogs() {
    const config = await getAuthHeaders()
    const { data } = await api.get('/admin/audit-logs', config)
    return data
}

export async function getFacilities() {
    const config = await getAuthHeaders()
    const { data } = await api.get('/admin/facilities', config)
    return data
}

export async function getMe() {
    const config = await getAuthHeaders()
    const { data } = await api.get('/me', config)
    return data.profile
}
