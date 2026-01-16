"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Cookies from "js-cookie"
import api from "@/lib/api"
import { UserRole } from "@/lib/types"

// Initial mock user for immediate usage before backend is ready
// WE WILL REMOVE THIS ONCE BACKEND IS CONNECTED
// import { mockDoctors, mockPatients, mockAdmins, mockLabTechnicians } from "@/lib/mock-data/data"

interface User {
    id: string
    firstName: string
    lastName: string
    email: string
    role: UserRole
    token?: string
}

interface AuthContextType {
    user: User | null
    login: (userName: string, role: UserRole, password?: string) => Promise<void>
    logout: () => void
    isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()
    const pathname = usePathname()

    // Check for existing session on mount
    useEffect(() => {
        const checkSession = async () => {
            const token = Cookies.get("healthnet_token")
            const storedUser = localStorage.getItem("healthnet_user")

            console.log("🔍 AuthProvider: Checking session...", {
                hasToken: !!token,
                hasStoredUser: !!storedUser
            })

            if (storedUser) {
                try {
                    const parsedUser = JSON.parse(storedUser);
                    setUser(parsedUser)
                    console.log("✅ AuthProvider: Restored user from localStorage", parsedUser.role);
                } catch (error) {
                    console.error("❌ AuthProvider: Failed to parse stored user", error)
                    localStorage.removeItem("healthnet_user")
                }
            } else if (!token) {
                console.log("ℹ️ AuthProvider: No token or stored user found.")
            }
            setIsLoading(false)
        }

        checkSession()
    }, [])

    const login = async (userName: string, role: UserRole, password?: string) => {
        setIsLoading(true)
        try {
            // Real API Login
            const { data } = await api.post('/auth/login', { userName, role, password })

            // Assuming response structure: { user: User, token: string }
            const { user: userData, token } = data

            // Save session
            Cookies.set("healthnet_token", token, { expires: 7 })
            localStorage.setItem("healthnet_user", JSON.stringify(userData))
            setUser(userData)

            // Redirect based on role
            // Redirect based on role (Normalize to lowercase to handle ADMIN/admin mismatch)
            const normalizedRole = userData.role.toLowerCase();
            console.log("Redirecting for role:", normalizedRole);

            switch (normalizedRole) {
                case "admin":
                    router.push("/admin")
                    break
                case "doctor":
                    router.push("/doctor")
                    break
                case "patient":
                    router.push("/patient")
                    break
                case "lab_tech":
                case "lab_technician":
                    router.push("/lab")
                    break
            }
        } catch (error) {
            console.error("Login failed", error)
            throw error;
        } finally {
            setIsLoading(false)
        }
    }

    const logout = () => {
        Cookies.remove("healthnet_token")
        localStorage.removeItem("healthnet_user")
        setUser(null)
        router.push("/login")
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
