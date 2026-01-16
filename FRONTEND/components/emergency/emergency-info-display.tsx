"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { AlertTriangle, Heart, Phone, User, Droplets, Pill, Shield, Activity, Clock } from "lucide-react"

interface EmergencyContact {
  name: string
  relationship: string
  phone: string
}

interface EmergencyInfo {
  patientName: string
  dateOfBirth: string
  bloodType: string
  allergies: string[]
  currentMedications: string[]
  chronicConditions: string[]
  emergencyContacts: EmergencyContact[]
  organDonor: boolean
  specialInstructions: string
  lastUpdated: string
}

interface EmergencyInfoDisplayProps {
  info: EmergencyInfo
}

export function EmergencyInfoDisplay({ info }: EmergencyInfoDisplayProps) {
  return (
    <div className="space-y-6">
      {/* Patient Identity */}
      <Card className="border-2 border-primary">
        <CardHeader className="bg-primary/5 pb-3">
          <CardTitle className="flex items-center gap-2 text-primary">
            <User className="h-5 w-5" />
            Patient Information
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Full Name</p>
              <p className="text-xl font-bold">{info.patientName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date of Birth</p>
              <p className="text-xl font-bold">{info.dateOfBirth}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Critical Medical Info */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Blood Type */}
        <Card className="border-2 border-red-500">
          <CardHeader className="bg-red-50 dark:bg-red-950/20 pb-3">
            <CardTitle className="flex items-center gap-2 text-red-600">
              <Droplets className="h-5 w-5" />
              Blood Type
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-4xl font-bold text-red-600 text-center">{info.bloodType}</p>
          </CardContent>
        </Card>

        {/* Organ Donor Status */}
        <Card className="border-2 border-green-500">
          <CardHeader className="bg-green-50 dark:bg-green-950/20 pb-3">
            <CardTitle className="flex items-center gap-2 text-green-600">
              <Heart className="h-5 w-5" />
              Organ Donor
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-2xl font-bold text-center">
              {info.organDonor ? (
                <Badge className="bg-green-500 text-white text-lg px-4 py-2">Yes - Registered Donor</Badge>
              ) : (
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  Not Registered
                </Badge>
              )}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Allergies - High Priority */}
      <Card className="border-2 border-orange-500">
        <CardHeader className="bg-orange-50 dark:bg-orange-950/20 pb-3">
          <CardTitle className="flex items-center gap-2 text-orange-600">
            <AlertTriangle className="h-5 w-5" />
            Known Allergies
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          {info.allergies.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {info.allergies.map((allergy, index) => (
                <Badge key={index} variant="destructive" className="text-base px-3 py-1">
                  {allergy}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No known allergies</p>
          )}
        </CardContent>
      </Card>

      {/* Current Medications */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Pill className="h-5 w-5 text-blue-500" />
            Current Medications
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          {info.currentMedications.length > 0 ? (
            <ul className="space-y-2">
              {info.currentMedications.map((medication, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <span className="font-medium">{medication}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No current medications</p>
          )}
        </CardContent>
      </Card>

      {/* Chronic Conditions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-purple-500" />
            Chronic Conditions
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          {info.chronicConditions.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {info.chronicConditions.map((condition, index) => (
                <Badge key={index} variant="outline" className="text-base px-3 py-1 border-purple-500 text-purple-600">
                  {condition}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No chronic conditions</p>
          )}
        </CardContent>
      </Card>

      {/* Special Instructions */}
      {info.specialInstructions && (
        <Card className="border-2 border-yellow-500">
          <CardHeader className="bg-yellow-50 dark:bg-yellow-950/20 pb-3">
            <CardTitle className="flex items-center gap-2 text-yellow-600">
              <Shield className="h-5 w-5" />
              Special Instructions
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-base">{info.specialInstructions}</p>
          </CardContent>
        </Card>
      )}

      <Separator className="my-6" />

      {/* Emergency Contacts */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-green-500" />
            Emergency Contacts
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="space-y-4">
            {info.emergencyContacts.map((contact, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div>
                  <p className="font-bold text-lg">{contact.name}</p>
                  <p className="text-sm text-muted-foreground">{contact.relationship}</p>
                </div>
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-600 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {contact.phone}
                </a>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Footer Notice */}
      <div className="text-center text-sm text-muted-foreground pt-4">
        <p>
          HealthNet - Ethiopian National Electronic Health Record System
        </p>
      </div>
    </div>
  )
}
