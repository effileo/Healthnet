"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, Loader2, Copy, Key, User } from "lucide-react"
import api from "@/lib/api"
import { toast } from "sonner"
import Link from "next/link"

const specializations = [
  "General Practice",
  "Internal Medicine",
  "Pediatrics",
  "Surgery",
  "Obstetrics & Gynecology",
  "Cardiology",
  "Dermatology",
  "Neurology",
  "Orthopedics",
  "Psychiatry",
  "Radiology",
  "Emergency Medicine",
]

export function RegisterDoctorForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [credentials, setCredentials] = useState<{ userName: string; password: string } | null>(null)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    licenseNo: "",
    specialization: "",
    facility: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Map facility string to ID (Mock mapping for now)
    const facilityMap: Record<string, number> = {
      "tikur_anbessa": 1,
      "st_paul": 2,
      "yekatit_12": 3,
      "alert": 4,
      "zewditu": 5
    }

    // Generate a unique temporary password in the frontend to guarantee uniqueness 
    // and satisfy the server's persistent validation requirement.
    const uniquePassword = Math.random().toString(36).slice(-4).toLowerCase() +
      Math.random().toString(36).slice(-4).toUpperCase() +
      "@" + new Date().getFullYear();

    const payload = {
      role: "DOCTOR",
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      licenseNo: formData.licenseNo,
      specialization: formData.specialization,
      facilityId: facilityMap[formData.facility] || 1,
      password: uniquePassword,
    }

    try {
      console.log("🚀 Sending Doctor Payload:", payload)
      const response = await api.post('/auth/register', payload)
      setIsLoading(false)
      setCredentials(response.data.credentials)
      setSuccess(true)
      toast.success("Doctor registered successfully!")
    } catch (error: any) {
      console.error("Doctor Registration failed", error)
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
            <CardTitle>Doctor Account Created</CardTitle>
          </div>
          <CardDescription>
            The doctor has been registered in the system. Provide these credentials for their first login.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Log-in ID (Doctor ID)</Label>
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
              The doctor should change their password immediately after their first successful login.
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
              phone: "",
              licenseNo: "",
              specialization: "",
              facility: "",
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
              <span className="font-semibold">Doctor registered successfully!</span>
              <br />
              Login credentials have been sent to the doctor&apos;s email address.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Register New Doctor</CardTitle>
        <CardDescription>
          Create a new doctor account. The doctor will receive login credentials via email.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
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
              <Label htmlFor="licenseNo">License Number *</Label>
              <Input
                id="licenseNo"
                value={formData.licenseNo}
                onChange={(e) => updateField("licenseNo", e.target.value)}
                placeholder="Medical license number"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialization">Specialization *</Label>
              <Select value={formData.specialization} onValueChange={(value) => updateField("specialization", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select specialization" />
                </SelectTrigger>
                <SelectContent>
                  {specializations.map((spec) => (
                    <SelectItem key={spec} value={spec.toLowerCase().replace(/\s+/g, "_")}>
                      {spec}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="facility">Assigned Facility *</Label>
              <Select value={formData.facility} onValueChange={(value) => updateField("facility", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select facility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tikur_anbessa">Tikur Anbessa Specialized Hospital</SelectItem>
                  <SelectItem value="st_paul">St. Paul's Hospital Millennium Medical College</SelectItem>
                  <SelectItem value="yekatit_12">Yekatit 12 Hospital</SelectItem>
                  <SelectItem value="alert">ALERT Hospital</SelectItem>
                  <SelectItem value="zewditu">Zewditu Memorial Hospital</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Registering Doctor...
              </>
            ) : (
              "Register Doctor"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
