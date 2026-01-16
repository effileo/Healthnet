"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FlaskConical, Download, Eye, Loader2 } from "lucide-react"
import { useState } from "react"
import api from "@/lib/api"

import { LabResult } from "@/lib/types"

interface LabResultsViewProps {
  labResults: LabResult[]
}

const statusColors: Record<string, string> = {
  normal: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  abnormal: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
}

export function LabResultsView({ labResults }: LabResultsViewProps) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null)

  // Use the backend URL from environment or fallback
  const backendUrl = "http://localhost:8000"

  const getFullUrl = (path: string) => {
    if (!path) return "#"
    // Remove leading slash if present
    const cleanPath = path.startsWith("/") ? path.slice(1) : path
    return `${backendUrl}/${cleanPath}`
  }

  const handleDownload = async (result: LabResult) => {
    if (!result.filePath) return

    setDownloadingId(result.id)
    try {
      // Fetch the file as a blob using our authorized api instance
      const fileUrl = getFullUrl(result.filePath)
      const response = await api.get(fileUrl, {
        responseType: 'blob',
        // Note: baseURL in api.ts is /api/v1, so we might need to bypass it or use absolute URL
        // However, axios.get(absoluteUrl) ignores the baseURL.
      })

      // Create a local URL for the blob
      const blob = new Blob([response.data], { type: response.headers['content-type'] })
      const url = window.URL.createObjectURL(blob)

      // Create a temporary link and click it
      const link = document.createElement('a')
      link.href = url

      // Try to determine filename from path or use a default
      const fileName = result.filePath.split('/').pop() || `${result.resultType || 'lab_result'}.pdf`
      link.setAttribute('download', fileName)

      document.body.appendChild(link)
      link.click()

      // Cleanup
      link.parentNode?.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Download failed:", error)
      alert("Failed to download file. Please try viewing it instead.")
    } finally {
      setDownloadingId(null)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FlaskConical className="h-5 w-5" />
          Laboratory Results
        </CardTitle>
        <CardDescription>View your lab test results and reports</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {labResults.length > 0 ? (
            labResults.map((result) => (
              <div key={result.id} className="rounded-lg border p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <FlaskConical className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold uppercase tracking-tight">{result.resultType?.replace(/_/g, " ") || "General Lab"}</h4>
                        <Badge variant="secondary" className={statusColors[result.status?.toLowerCase()] || ""}>
                          {result.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {new Date(result.createdAt).toLocaleDateString()} • Ordered by Dr. {result.doctor?.user ? `${result.doctor.user.firstName} ${result.doctor.user.lastName}` : "Assigned Physician"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {result.filePath ? (
                      <>
                        <Button variant="outline" size="sm" asChild>
                          <a href={getFullUrl(result.filePath)} target="_blank" rel="noopener noreferrer">
                            <Eye className="mr-1 h-4 w-4" />
                            View
                          </a>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownload(result)}
                          disabled={downloadingId === result.id}
                        >
                          {downloadingId === result.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Download className="h-4 w-4" />
                          )}
                        </Button>
                      </>
                    ) : (
                      <p className="text-xs text-muted-foreground italic mt-2">No file available</p>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-muted-foreground italic border rounded-lg border-dashed">
              No laboratory results found in your electronic record.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
