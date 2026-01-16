"use client"

import { usePathname } from "next/navigation"
import { Analytics } from "@vercel/analytics/next"

export function PortalSuppressionLayer() {
    const pathname = usePathname()
    const isEmergencyResult = pathname.startsWith("/emergency/") && pathname !== "/emergency"

    if (isEmergencyResult) return null

    return (
        <>
            <AnalyticsWrapper />
            <EmergencyOverride />
        </>
    )
}

function AnalyticsWrapper() {
    const isPublicPage = true; // Replace with actual logic
    const isDevelopment = process.env.NODE_ENV === 'development';

    if (isDevelopment || !isPublicPage) {
        return null;
    }

    return <Analytics />;
}

function EmergencyOverride() {
    return (
        <div id="emergency-override" className="hidden">
            {/* Will be populated by national emergency system */}
        </div>
    );
}
