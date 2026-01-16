"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, Loader2, Upload, X, FileText, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const testTypes = [
  "Complete Blood Count (CBC)",
  "Fasting Blood Glucose",
  "HbA1c",
  "Lipid Panel",
  "Liver Function Test (LFT)",
  "Kidney Function Test (KFT)",
  "Thyroid Panel (TSH, T3, T4)",
  "Urinalysis",
  "Blood Culture",
  "Urine Culture",
  "Stool Analysis",
  "Coagulation Profile",
  "Electrolyte Panel",
  "C-Reactive Protein (CRP)",
  "ESR (Erythrocyte Sedimentation Rate)",
  "HIV Test",
  "Hepatitis Panel",
  "Malaria Test",
  "X-Ray Report",
  "CT Scan Report",
  "MRI Report",
  "ECG Report",
  "Ultrasound Report",
  "Other",
]

interface Patient {
  id: string
  name: string
  upi: string
}

import api from "@/lib/api"
import { useEffect } from "react"
import { toast } from "sonner"

export function UploadResultForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [isFetchingPatients, setIsFetchingPatients] = useState(true)
  const [success, setSuccess] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [patients, setPatients] = useState<Patient[]>([])
  const [formData, setFormData] = useState({
    patientId: "",
    resultType: "",
    resultStatus: "normal", // defaulting
    notes: "",
  })

  useEffect(() => {
    async function fetchPatients() {
      try {
        const res = await api.get("my-patients")
        if (res.data.success) {
          setPatients(res.data.patients)
        }
      } catch (error) {
        console.error("Error fetching patients:", error)
        toast.error("Failed to load patients list")
      } finally {
        setIsFetchingPatients(false)
      }
    }
    fetchPatients()
  }, [])

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.upi.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && (droppedFile.type === "application/pdf" || droppedFile.type.startsWith("image/"))) {
      setFile(droppedFile)
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !formData.patientId || !formData.resultType) return

    setIsLoading(true)
    try {
      const data = new FormData()
      data.append("patientId", formData.patientId)
      data.append("resultType", formData.resultType)
      data.append("resultStatus", formData.resultStatus)
      data.append("notes", formData.notes)
      data.append("filePath", file) // backend expects 'filePath' field name from multer

      const res = await api.post("medical-record/labResult", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      if (res.data.success) {
        setSuccess(true)
        toast.success("Lab result uploaded successfully")
        setTimeout(() => {
          setSuccess(false)
          setFile(null)
          setFormData({ patientId: "", resultType: "", resultStatus: "normal", notes: "" })
          setSearchQuery("")
        }, 3000)
      }
    } catch (error: any) {
      console.error("Upload failed:", error)
      const errorMsg = error.response?.data?.message || error.message
      toast.error(`Upload failed: ${errorMsg}`)
    } finally {
      setIsLoading(false)
    }
  }

  const selectedPatient = patients.find((p) => p.id === formData.patientId)

  if (success) {
    return (
      <Card>
        <CardContent className="pt-6">
          <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <AlertDescription className="text-green-800 dark:text-green-200">
              <span className="font-semibold">Lab result uploaded successfully!</span>
              <br />
              The result has been linked to the patient&apos;s record and the assigned doctor has been notified.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Lab Result</CardTitle>
        <CardDescription>Upload laboratory test results and link them to a patient record</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient Search */}
          <div className="space-y-2">
            <Label>Search Patient *</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or UPI..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            {searchQuery && (
              <div className="max-h-48 overflow-y-auto rounded-md border bg-background">
                {filteredPatients.length > 0 ? (
                  filteredPatients.map((patient) => (
                    <button
                      key={patient.id}
                      type="button"
                      className="flex w-full items-center justify-between p-3 text-left hover:bg-muted transition-colors"
                      onClick={() => {
                        setFormData({ ...formData, patientId: patient.id })
                        setSearchQuery("")
                      }}
                    >
                      <span className="font-medium">{patient.name}</span>
                      <Badge variant="outline">{patient.upi}</Badge>
                    </button>
                  ))
                ) : (
                  <p className="p-3 text-sm text-muted-foreground">No patients found</p>
                )}
              </div>
            )}
            {selectedPatient && (
              <div className="flex items-center justify-between rounded-md border bg-primary/5 p-3">
                <div>
                  <span className="font-medium">{selectedPatient.name}</span>
                  <Badge variant="outline" className="ml-2">
                    {selectedPatient.upi}
                  </Badge>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setFormData({ ...formData, patientId: "" })}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="resultType">Test Type *</Label>
              <Select
                value={formData.resultType}
                onValueChange={(value) => setFormData({ ...formData, resultType: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select test type" />
                </SelectTrigger>
                <SelectContent>
                  {testTypes.map((type) => (
                    <SelectItem key={type} value={type.toLowerCase().replace(/\s+/g, "_")}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="resultStatus">Result Status *</Label>
              <Select
                value={formData.resultStatus}
                onValueChange={(value) => setFormData({ ...formData, resultStatus: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="abnormal">Abnormal</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="pending_review">Pending Review</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* File Upload Zone */}
          <div className="space-y-2">
            <Label>Lab Result File *</Label>
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/50 p-8 transition-colors hover:border-primary/50"
            >
              {file ? (
                <div className="flex items-center gap-4">
                  <FileText className="h-10 w-10 text-primary" />
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <Button type="button" variant="ghost" size="icon" onClick={() => setFile(null)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <>
                  <Upload className="mb-4 h-10 w-10 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">PDF or Images (max 10MB)</p>
                  <Input type="file" accept=".pdf,image/*" onChange={handleFileSelect} className="mt-4 max-w-xs" />
                </>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes / Comments</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any additional notes or observations about the test results"
              rows={3}
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || !file || !formData.patientId || !formData.resultType || !formData.resultStatus}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload Lab Result
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
