"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, Loader2, Copy, Key, User } from "lucide-react"
import api from "@/lib/api"
import { toast } from "sonner"
import Link from "next/link"

export function RegisterPatientForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [credentials, setCredentials] = useState<{ userName: string; password: string } | null>(null)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    phone: "",
    address: "",
    bloodType: "",
    insuranceStatus: "",
    insuranceProvider: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    allergies: "",
    chronicDiseases: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Generate a unique temporary password in the frontend to guarantee uniqueness 
    // and satisfy the server's persistent validation requirement.
    const uniquePassword = Math.random().toString(36).slice(-4).toLowerCase() +
      Math.random().toString(36).slice(-4).toUpperCase() +
      "@" + new Date().getFullYear();

    const payload = {
      role: "PATIENT",
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      dob: new Date(formData.dateOfBirth).toISOString(),
      gender: formData.gender ? formData.gender.toUpperCase() : undefined,
      address: formData.address,
      bloodType: formData.bloodType.replace("+", "_POS").replace("-", "_NEG"),
      insuranceStatus: formData.insuranceStatus === "active" ? "INSURED" : "UNINSURED",
      insuranceProvider: formData.insuranceProvider || "N/A",
      allergies: formData.allergies || "None",
      chronicDiseases: formData.chronicDiseases || "None",
      emergencyInfo: {
        contactName: formData.emergencyContactName,
        contactPhone: formData.emergencyContactPhone,
        relation: "Family",
        bloodType: formData.bloodType.replace("+", "_POS").replace("-", "_NEG"),
      },
      password: uniquePassword,
    }

    try {
      console.log("🚀 Sending Patient Payload:", payload)
      const response = await api.post('/auth/register', payload)
      setIsLoading(false)
      setCredentials(response.data.credentials)
      setSuccess(true)
      toast.success("Patient registered successfully!")
    } catch (error: any) {
      console.error("Patient Registration failed", error)
      setIsLoading(false)

      let errorMsg = "Registration failed";
      const serverErrors = error.response?.data?.errors;

      if (serverErrors && Array.isArray(serverErrors)) {
        errorMsg = serverErrors.map((e: any) => `${e.field}: ${e.message}`).join(" | ");
      } else if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      }

      toast.error(errorMsg, {
        duration: 8000,
        description: "Check the console for more details"
      })
    }
  }

  const handleCopy = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard");
      } else {
        // Fallback for non-secure contexts or older browsers
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
        toast.success("Copied to clipboard");
      }
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error("Failed to copy to clipboard");
    }
  }

  if (success && credentials) {
    return (
      <Card className="border-green-200 dark:border-green-800">
        <CardHeader className="bg-green-50/50 dark:bg-green-950/20">
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
            <CheckCircle className="h-6 w-6" />
            <CardTitle>Registration Complete</CardTitle>
          </div>
          <CardDescription>
            The patient has been registered. Please provide them with the following credentials.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Log-in ID (UPI)</Label>
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg border border-border">
                <User className="h-4 w-4 text-primary" />
                <code className="flex-1 font-bold text-lg">{credentials.userName}</code>
                <Button size="icon" variant="ghost" onClick={() => handleCopy(credentials.userName)}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Temporary Password</Label>
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg border border-border">
                <Key className="h-4 w-4 text-primary" />
                <code className="flex-1 font-bold text-lg">{credentials.password}</code>
                <Button size="icon" variant="ghost" onClick={() => handleCopy(credentials.password)}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <Alert className="bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900 text-amber-800 dark:text-amber-200">
            <AlertDescription>
              These credentials will not be shown again. Ensure the patient notes them down.
            </AlertDescription>
          </Alert>
        </CardContent>
        <CardFooter className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" onClick={() => {
            setSuccess(false)
            setCredentials(null)
            setFormData({
              firstName: "",
              lastName: "",
              email: "",
              dateOfBirth: "",
              gender: "",
              phone: "",
              address: "",
              bloodType: "",
              insuranceStatus: "",
              insuranceProvider: "",
              emergencyContactName: "",
              emergencyContactPhone: "",
              allergies: "",
              chronicDiseases: "",
            })
          }}>
            Register Another
          </Button>
          <Button className="flex-1" asChild>
            <Link href="/admin/users">Return to Directory</Link>
          </Button>
        </CardFooter>
      </Card>
    )
  }

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (success) {
    return (
      <Card>
        <CardContent className="pt-6">
          <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <AlertDescription className="text-green-800 dark:text-green-200">
              <span className="font-semibold">Patient registered successfully!</span>
              <br />
              UPI and QR code have been generated. Login credentials have been sent to the patient&apos;s email.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Register New Patient</CardTitle>
        <CardDescription>
          Fill in the patient details to create a new account. A Unique Patient Identifier (UPI) and QR code will be
          automatically generated.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Personal Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateField("dateOfBirth", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select value={formData.gender} onValueChange={(value) => updateField("gender", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => updateField("address", e.target.value)}
                placeholder="Enter full address"
                required
              />
            </div>
          </div>

          {/* Medical Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Medical Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="bloodType">Blood Type *</Label>
                <Select value={formData.bloodType} onValueChange={(value) => updateField("bloodType", value)}>
                  <SelectTrigger>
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
            </div>
            <div className="space-y-2">
              <Label htmlFor="allergies">Known Allergies</Label>
              <Textarea
                id="allergies"
                value={formData.allergies}
                onChange={(e) => updateField("allergies", e.target.value)}
                placeholder="List any known allergies (comma separated)"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="chronicDiseases">Chronic Diseases</Label>
              <Textarea
                id="chronicDiseases"
                value={formData.chronicDiseases}
                onChange={(e) => updateField("chronicDiseases", e.target.value)}
                placeholder="List any chronic conditions (comma separated)"
              />
            </div>
          </div>

          {/* Insurance Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Insurance Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="insuranceStatus">Insurance Status *</Label>
                <Select
                  value={formData.insuranceStatus}
                  onValueChange={(value) => updateField("insuranceStatus", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                <Input
                  id="insuranceProvider"
                  value={formData.insuranceProvider}
                  onChange={(e) => updateField("insuranceProvider", e.target.value)}
                  placeholder="Enter provider name"
                />
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Emergency Contact</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="emergencyContactName">Contact Name *</Label>
                <Input
                  id="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={(e) => updateField("emergencyContactName", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyContactPhone">Contact Phone *</Label>
                <Input
                  id="emergencyContactPhone"
                  value={formData.emergencyContactPhone}
                  onChange={(e) => updateField("emergencyContactPhone", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Registering Patient...
              </>
            ) : (
              "Register Patient"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
