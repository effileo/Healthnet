"use client"

import { usePathname } from "next/navigation"
import { ModeToggle } from "@/components/mode-toggle"

export function GlobalUI() {
    const pathname = usePathname()

    // Hide global floating UI on emergency results pages
    // Also covers sub-paths like /emergency/[id]
    const isEmergencyResult = pathname.startsWith("/emergency/") && pathname !== "/emergency"

    if (isEmergencyResult) {
        if (typeof document !== "undefined") {
            document.body.classList.add("emergency-mode")
        }
        return null
    } else {
        if (typeof document !== "undefined") {
            document.body.classList.remove("emergency-mode")
        }
    }

    return (
        <ModeToggle className="fixed bottom-4 right-4 z-50 print:hidden" />
    )
}
