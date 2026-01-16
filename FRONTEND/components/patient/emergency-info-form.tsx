"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Edit2, CheckCircle, Loader2, AlertTriangle, X, Plus, XCircle } from "lucide-react"
import { updatePatientEmergencyInfo } from "@/lib/actions/patient"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

interface EmergencyInfoFormProps {
  patient: any
  initialEmergencyInfo: any
}

export function EmergencyInfoForm({ patient, initialEmergencyInfo }: EmergencyInfoFormProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  // Helper to map UI blood types to schema enums (e.g. "A+" -> "A_POS")
  const mapBloodTypeToEnum = (bt: string) => bt.replace("+", "_POS").replace("-", "_NEG")
  const mapEnumToBloodType = (en: string) => en?.replace("_POS", "+").replace("_NEG", "-")

  const [formData, setFormData] = useState({
    bloodType: mapEnumToBloodType(initialEmergencyInfo?.bloodType) || "O+",
    emergencyContactName: initialEmergencyInfo?.emergencyContactName || patient.emergencyContact?.name || "",
    emergencyContactPhone: initialEmergencyInfo?.emergencyContactPhone || patient.emergencyContact?.phone || "",
    emergencyContactRelation: initialEmergencyInfo?.emergencyContactRelation || patient.emergencyContact?.relationship || "",
  })

  const [allergies, setAllergies] = useState<string[]>(
    patient.allergies ? patient.allergies.map((a: any) => a.allergey) : []
  )
  const [chronicDiseases, setChronicDiseases] = useState<string[]>(
    initialEmergencyInfo?.chronicDiseases ? initialEmergencyInfo.chronicDiseases.split(",").map((s: string) => s.trim()).filter(Boolean) : []
  )
  const [newAllergy, setNewAllergy] = useState("")
  const [newDisease, setNewDisease] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const payload = {
        emergencyInfo: {
          bloodType: mapBloodTypeToEnum(formData.bloodType),
          chronicDiseases: chronicDiseases.join(", "),
          emergencyContactName: formData.emergencyContactName,
          emergencyContactPhone: formData.emergencyContactPhone,
          emergencyContactRelation: formData.emergencyContactRelation,
        },
        allergies: allergies
      }

      const id = patient.id?.toString() || (patient as any).upi
      await updatePatientEmergencyInfo(id, payload)

      setIsEditing(false)
      toast.success("Emergency information updated successfully!")
      router.refresh()
    } catch (err: any) {
      console.error("Failed to update emergency info:", err)
      const msg = err.response?.data?.message || err.message || "Failed to update emergency information"
      setError(msg)
      toast.error("Update failed")
    } finally {
      setIsLoading(false)
    }
  }

  const addAllergy = () => {
    if (newAllergy.trim() && !allergies.includes(newAllergy.trim())) {
      setAllergies([...allergies, newAllergy.trim()])
      setNewAllergy("")
    }
  }

  const removeAllergy = (allergy: string) => {
    setAllergies(allergies.filter((a) => a !== allergy))
  }

  const addDisease = () => {
    if (newDisease.trim() && !chronicDiseases.includes(newDisease.trim())) {
      setChronicDiseases([...chronicDiseases, newDisease.trim()])
      setNewDisease("")
    }
  }

  const removeDisease = (disease: string) => {
    setChronicDiseases(chronicDiseases.filter((d) => d !== disease))
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            Emergency Information
          </CardTitle>
          <CardDescription>
            Critical health data visible during emergency situations
          </CardDescription>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} variant="outline" size="sm" className="gap-2">
            <Edit2 className="h-4 w-4" />
            Edit Info
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {error && (
          <Alert variant="destructive" className="mb-6 animate-in fade-in slide-in-from-top-4">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle className="font-bold">Update Failed</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!isEditing ? (
          <div className="space-y-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Blood Type</p>
                <Badge variant="destructive" className="text-xl px-4 py-1">
                  {formData.bloodType}
                </Badge>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Known Allergies</p>
                <div className="flex flex-wrap gap-2">
                  {allergies.length > 0 ? (
                    allergies.map((a) => (
                      <Badge key={a} variant="outline" className="text-sm">
                        {a}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-muted-foreground italic">None reported</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Chronic Conditions</p>
                <div className="flex flex-wrap gap-2">
                  {chronicDiseases.length > 0 ? (
                    chronicDiseases.map((d) => (
                      <Badge key={d} variant="secondary" className="text-sm">
                        {d}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-muted-foreground italic">None reported</p>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">Emergency Contact</p>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase">Name</p>
                  <p className="text-lg font-medium">{formData.emergencyContactName || "Not set"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase">Phone</p>
                  <p className="text-lg font-medium">{formData.emergencyContactPhone || "Not set"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase">Relationship</p>
                  <p className="text-lg font-medium">{formData.emergencyContactRelation || "Not set"}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Blood Type */}
            <div className="space-y-2">
              <Label htmlFor="bloodType">Blood Type</Label>
              <Select
                value={formData.bloodType}
                onValueChange={(value) => setFormData({ ...formData, bloodType: value })}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select blood type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A+">A+</SelectItem>
                  <SelectItem value="A-">A-</SelectItem>
                  <SelectItem value="B+">B+</SelectItem>
                  <SelectItem value="B-">B-</SelectItem>
                  <SelectItem value="AB+">AB+</SelectItem>
                  <SelectItem value="AB-">AB-</SelectItem>
                  <SelectItem value="O+">O+</SelectItem>
                  <SelectItem value="O-">O-</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Allergies */}
            <div className="space-y-2">
              <Label>Known Allergies</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {allergies.map((allergy) => (
                  <Badge key={allergy} variant="destructive" className="text-sm">
                    {allergy}
                    <button type="button" onClick={() => removeAllergy(allergy)} className="ml-2 hover:opacity-70">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2 max-w-md">
                <Input
                  placeholder="Add allergy"
                  value={newAllergy}
                  onChange={(e) => setNewAllergy(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addAllergy())}
                />
                <Button type="button" variant="outline" onClick={addAllergy}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Chronic Diseases */}
            <div className="space-y-2">
              <Label>Chronic Conditions</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {chronicDiseases.map((disease) => (
                  <Badge key={disease} variant="secondary" className="text-sm">
                    {disease}
                    <button type="button" onClick={() => removeDisease(disease)} className="ml-2 hover:opacity-70">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2 max-w-md">
                <Input
                  placeholder="Add chronic condition"
                  value={newDisease}
                  onChange={(e) => setNewDisease(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addDisease())}
                />
                <Button type="button" variant="outline" onClick={addDisease}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="space-y-4 pt-4 border-t">
              <Label className="text-base font-semibold">Emergency Contact</Label>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="emergencyContactName">Name</Label>
                  <Input
                    id="emergencyContactName"
                    value={formData.emergencyContactName}
                    onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContactPhone">Phone</Label>
                  <Input
                    id="emergencyContactPhone"
                    value={formData.emergencyContactPhone}
                    onChange={(e) => setFormData({ ...formData, emergencyContactPhone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContactRelation">Relationship</Label>
                  <Input
                    id="emergencyContactRelation"
                    value={formData.emergencyContactRelation}
                    onChange={(e) => setFormData({ ...formData, emergencyContactRelation: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit" disabled={isLoading} className="gap-2">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
                Save Information
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsEditing(false)
                  setError(null)
                  // Reset form to original data
                  setFormData({
                    bloodType: mapEnumToBloodType(initialEmergencyInfo?.bloodType) || "O+",
                    emergencyContactName: initialEmergencyInfo?.emergencyContactName || patient.emergencyContact?.name || "",
                    emergencyContactPhone: initialEmergencyInfo?.emergencyContactPhone || patient.emergencyContact?.phone || "",
                    emergencyContactRelation: initialEmergencyInfo?.emergencyContactRelation || patient.emergencyContact?.relationship || "",
                  })
                  setAllergies(patient.allergies ? patient.allergies.map((a: any) => a.allergey) : [])
                  setChronicDiseases(initialEmergencyInfo?.chronicDiseases ? initialEmergencyInfo.chronicDiseases.split(", ").filter(Boolean) : [])
                }}
                disabled={isLoading}
                className="gap-2"
              >
                <XCircle className="h-4 w-4" />
                Cancel
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
