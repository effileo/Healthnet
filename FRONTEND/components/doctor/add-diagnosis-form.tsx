"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { CheckCircle, Loader2, AlertTriangle } from "lucide-react"

interface AddDiagnosisFormProps {
  patientId: string
  patientName?: string
}

export function AddDiagnosisForm({ patientId, patientName = "Patient" }: AddDiagnosisFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    diagnosisText: "", // Disease Name (e.g. "Acute Upper Respiratory Infection")
    symptoms: "",
    medications: "",
    suggestions: "",
    conclusion: "",
    emergencyVisible: false,

    // Legacy/Metadata fields
    icdCode: "",
    followUp: "",
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const payload = {
        patientId: patientId,  // Send as-is (UPI string)
        disease_name: formData.diagnosisText,
        symptoms: formData.symptoms,
        medications: formData.medications,
        suggestions: formData.suggestions || null,
        conclusion: formData.conclusion || null,
        emergencyVisibilty: formData.emergencyVisible  // Note: typo matches backend
      }

      const response = await fetch('http://localhost:8000/api/v1/diagnosis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        const errorData = await response.json()
        const errorMessage = errorData.message || 'Failed to save diagnosis'
        throw new Error(errorMessage)
      }

      setIsLoading(false)
      setSuccess(true)

      setTimeout(() => {
        router.push(`/doctor/patients/${patientId}`)
      }, 2000)
    } catch (error: any) {
      console.error('Error saving diagnosis:', error)
      setIsLoading(false)
      // Show the actual error message from backend
      alert(`Failed to save diagnosis: ${error.message}`)
    }
  }

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (success) {
    return (
      <Card>
        <CardContent className="pt-6">
          <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <AlertDescription className="text-green-800 dark:text-green-200">
              <span className="font-semibold">Diagnosis added successfully!</span>
              <br />
              The patient record has been updated. Redirecting...
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Add Diagnosis Record</CardTitle>
        <CardDescription>Enter detailed clinical findings and treatment plan for {patientName}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Section 1: Core Diagnosis */}
          <div className="space-y-4 rounded-lg bg-muted/20 p-4 border border-border/50">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <span className="bg-primary text-primary-foreground h-6 w-6 rounded-full flex items-center justify-center text-xs">1</span>
              Clinical Findings
            </h3>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="diagnosisText">Disease Name / Diagnosis *</Label>
                <Input
                  id="diagnosisText"
                  value={formData.diagnosisText}
                  onChange={(e) => updateField("diagnosisText", e.target.value)}
                  placeholder="e.g. Acute Bronchitis"
                  className="text-lg font-medium"
                  required
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="symptoms">Symptoms & Clinical Presentation *</Label>
                <Textarea
                  id="symptoms"
                  value={formData.symptoms}
                  onChange={(e) => updateField("symptoms", e.target.value)}
                  placeholder="Describe patient's symptoms, onset, and duration..."
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="icdCode">ICD-10 Code (Optional)</Label>
                <Input
                  id="icdCode"
                  value={formData.icdCode}
                  onChange={(e) => updateField("icdCode", e.target.value)}
                  placeholder="e.g., J20.9"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Treatment */}
          <div className="space-y-4 rounded-lg bg-muted/20 p-4 border border-border/50">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <span className="bg-purple-600 text-white h-6 w-6 rounded-full flex items-center justify-center text-xs">2</span>
              Treatment Plan
            </h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="medications">Prescribed Medications & Dosage *</Label>
                <Textarea
                  id="medications"
                  value={formData.medications}
                  onChange={(e) => updateField("medications", e.target.value)}
                  placeholder="1. Medication Name - Dosage - Frequency&#10;2. ..."
                  rows={5}
                  required
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground">Detailed usage instructions for the patient.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="suggestions">Lifestyle Suggestions & Advice</Label>
                <Textarea
                  id="suggestions"
                  value={formData.suggestions}
                  onChange={(e) => updateField("suggestions", e.target.value)}
                  placeholder="Dietary changes, rest, exercise recommendations..."
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Section 3: Conclusion & Meta */}
          <div className="space-y-4 rounded-lg bg-muted/20 p-4 border border-border/50">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <span className="bg-green-600 text-white h-6 w-6 rounded-full flex items-center justify-center text-xs">3</span>
              Conclusion & Settings
            </h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="conclusion">Medical Conclusion / Prognosis</Label>
                <Textarea
                  id="conclusion"
                  value={formData.conclusion}
                  onChange={(e) => updateField("conclusion", e.target.value)}
                  placeholder="Summary of diagnosis and expected outcome..."
                  rows={2}
                />
              </div>

              <div className="flex flex-col md:flex-row gap-6 pt-2">
                <div className="space-y-2 flex-1">
                  <Label htmlFor="followUp">Follow-up Required</Label>
                  <Select value={formData.followUp} onValueChange={(value) => updateField("followUp", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select follow-up" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1_week">1 Week</SelectItem>
                      <SelectItem value="2_weeks">2 Weeks</SelectItem>
                      <SelectItem value="1_month">1 Month</SelectItem>
                      <SelectItem value="none">None</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-4 rounded-md border p-4 bg-background flex-1">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <div className="flex-1 space-y-1">
                    <Label htmlFor="emergency-visible" className="font-medium">Emergency Visibility</Label>
                    <p className="text-xs text-muted-foreground">
                      Only enable if this condition is critical for emergency care.
                    </p>
                  </div>
                  <Switch
                    id="emergency-visible"
                    checked={formData.emergencyVisible}
                    onCheckedChange={(checked) => updateField("emergencyVisible", checked)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1 h-12 text-lg" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving Diagnosis...
                </>
              ) : (
                "Save Complete Record"
              )}
            </Button>
            <Button type="button" variant="outline" className="h-12 px-8" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
