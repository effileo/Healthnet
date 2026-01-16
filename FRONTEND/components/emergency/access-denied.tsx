"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface AccessDeniedProps {
  message?: string
  onRetry?: () => void
}

export function AccessDenied({ message, onRetry }: AccessDeniedProps) {
  return (
    <Card className="max-w-md mx-auto border-destructive">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center">
          <AlertTriangle className="h-8 w-8 text-destructive" />
        </div>
        <CardTitle className="text-2xl text-destructive">Access Denied</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-center">
        <p className="text-muted-foreground">
          {message ||
            "Unable to retrieve emergency information. The patient ID may be invalid or the QR code has expired."}
        </p>
        <div className="flex flex-col gap-2">
          {onRetry && (
            <Button onClick={onRetry} variant="outline">
              Try Again
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
