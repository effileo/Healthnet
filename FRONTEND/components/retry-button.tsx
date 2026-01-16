"use client"
import React from "react"

export function RetryButton() {
    return (
        <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md"
        >
            Retry
        </button>
    )
}
