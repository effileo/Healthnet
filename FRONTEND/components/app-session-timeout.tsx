"use client"

import { SessionTimeout } from "@/components/session-timeout"
import { ModeToggle } from "@/components/mode-toggle"

import { Toaster } from "@/components/ui/sonner"

interface AppSessionTimeoutProps {
    children: React.ReactNode
}

export function AppSessionTimeout({ children }: AppSessionTimeoutProps) {
    return (
        <SessionTimeout
            timeoutMinutes={15}
            warningMinutes={2}
            onTimeout={() => {
                // Clear sensitive data on timeout
                window.location.href = '/login?reason=timeout'
            }}
        >
            {children}
        </SessionTimeout>
    )
}
