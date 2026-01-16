"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Edit2, CheckCircle, Loader2, User, XCircle, AlertTriangle } from "lucide-react"
import { PatientUser } from "@/lib/types"
import { updateUserProfile } from "@/lib/actions/patient"
import { toast } from "sonner"
import { ChangePasswordForm } from "@/components/dashboard/change-password-form"

interface ProfileFormProps {
  profile: PatientUser
}

export function ProfileForm({ profile: rawProfile }: ProfileFormProps) {
  // Use any to handle the raw backend structure which has nested 'patient'
  const profile = rawProfile as any;
  const patient = profile.patient || {};

  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    firstName: profile.firstName || "",
    lastName: profile.lastName || "",
    email: profile.email || "",
    phone: profile.phone || "",
    address: patient.address || profile.address || "",
  })

  // Read-only data
  const readOnlyData = {
    upi: patient.upi || profile.upi || "Not Assigned",
    dateOfBirth: patient.dob || profile.dateOfBirth ? new Date(patient.dob || profile.dateOfBirth).toLocaleDateString() : "Not set",
    gender: patient.gender || profile.gender || "Not set",
    bloodType: patient.bloodType || profile.bloodType || (patient.emergencyInfo?.bloodType ? patient.emergencyInfo.bloodType.replace("_POS", "+").replace("_NEG", "-") : "O+"),
    insuranceStatus: patient.insuranceStatus || "Active",
    insuranceProvider: "National Health Insurance",
    assignedDoctor: patient.assignedDoctorId ? `Doctor ID: ${patient.assignedDoctorId}` : "Not Assigned",
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const userId = profile.id.toString()
      await updateUserProfile(userId, formData)

      setIsEditing(false)
      toast.success("Profile updated successfully")
    } catch (err: any) {
      console.error("Update failed:", err)
      const msg = err.response?.data?.message || err.message || "Failed to update profile"
      setError(msg)
      toast.error(msg)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                {formData.firstName?.[0]}{formData.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
            <div className="text-center md:text-left flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">
                    {formData.firstName} {formData.lastName}
                  </h2>
                  <p className="text-muted-foreground">
                    <Badge variant="outline" className="mr-2">
                      {readOnlyData.upi}
                    </Badge>
                    Patient Identity Verified
                  </p>
                </div>
                {!isEditing && (
                  <Button onClick={() => setIsEditing(true)} variant="outline" size="sm" className="gap-2">
                    <Edit2 className="h-4 w-4" />
                    Edit Profile
                  </Button>
                )}
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-2 md:justify-start">
                <Badge>{readOnlyData.bloodType}</Badge>
                <Badge variant="secondary">{readOnlyData.insuranceStatus} Insurance</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Editable Information */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Contact Information
            </CardTitle>
            <CardDescription>
              {isEditing ? "Modify your contact details" : "Your current contact details"}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertTriangle className="h-5 w-5" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!isEditing ? (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">First Name</p>
                  <p className="text-lg">{formData.firstName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Last Name</p>
                  <p className="text-lg">{formData.lastName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Email</p>
                  <p className="text-lg">{formData.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Phone Number</p>
                  <p className="text-lg">{formData.phone || "Not set"}</p>
                </div>
              </div>
              <div className="space-y-1 border-t pt-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Address</p>
                <p className="text-lg">{formData.address || "No address provided"}</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit" disabled={isLoading} className="gap-2">
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
                  Save Changes
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditing(false)
                    setError(null)
                    // Reset form to original profile data
                    setFormData({
                      firstName: profile.firstName || "",
                      lastName: profile.lastName || "",
                      email: profile.email || "",
                      phone: profile.phone || "",
                      address: (profile as any).address || "",
                    })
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

      {/* Read-only Information */}
      {/* Read-only Information */}
      <Card>
        <CardHeader>
          <CardTitle>Medical Information</CardTitle>
          <CardDescription>This information can only be modified by your healthcare provider</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Date of Birth</p>
              <p className="font-medium">{readOnlyData.dateOfBirth}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Gender</p>
              <p className="font-medium">{readOnlyData.gender}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Blood Type</p>
              <p className="font-medium">{readOnlyData.bloodType}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Assigned Doctor</p>
              <p className="font-medium">{readOnlyData.assignedDoctor}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Insurance Provider</p>
              <p className="font-medium">{readOnlyData.insuranceProvider}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Insurance Status</p>
              <Badge variant="secondary">{readOnlyData.insuranceStatus}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Security - Personal Password Change */}
      <ChangePasswordForm />
    </div>
  )
}
