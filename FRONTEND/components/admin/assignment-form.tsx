"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Loader2, X } from "lucide-react"
import api from "@/lib/api"
import { toast } from "sonner"

interface Doctor {
  id: number
  specialization: string
  licenseNo: string
  user: {
    firstName: string
    lastName: string
    email: string
  }
}

interface Patient {
  id: number
  upi: string
  user: {
    firstName: string
    lastName: string
  }
}

interface Assignment {
  id: number
  doctor: Doctor
  patient: Patient
}

export function AssignmentForm() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [patients, setPatients] = useState<Patient[]>([])
  const [assignments, setAssignments] = useState<Assignment[]>([])

  const [selectedDoctor, setSelectedDoctor] = useState("")
  const [selectedPatient, setSelectedPatient] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  // Fetch initial data
  const fetchData = async () => {
    try {
      const [doctorsRes, patientsRes, assignmentsRes] = await Promise.all([
        api.get("/doctors"),
        api.get("/patients"),
        api.get("/assignments"),
      ])

      // Handle potential pagination wrapper or direct array
      setDoctors(doctorsRes.data.doctors?.doctors || doctorsRes.data.doctors || [])
      setPatients(patientsRes.data.patients?.patients || patientsRes.data.patients || [])
      setAssignments(assignmentsRes.data.data || []) // assignments controller returns { data: [...] }
    } catch (error) {
      console.error("Failed to fetch data", error)
      toast.error("Failed to load doctors and patients")
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDoctor || !selectedPatient) return

    setIsLoading(true)
    try {
      await api.post("/assignments", {
        doctorId: selectedDoctor,
        patientId: selectedPatient
      })

      setSuccess(true)
      setSelectedDoctor("")
      setSelectedPatient("")
      fetchData() // Refresh list

      setTimeout(() => setSuccess(false), 3000)
    } catch (error: any) {
      console.error("Assignment failed", error)
      toast.error(error.response?.data?.message || "Failed to assign patient")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to remove this assignment?")) return

    try {
      // Backend uses PATCH for delete (oddly)
      await api.patch(`/assignments/${id}`)
      toast.success("Assignment removed")
      fetchData()
    } catch (error) {
      console.error("Failed to delete", error)
      toast.error("Failed to remove assignment")
    }
  }

  // Filter patients who are NOT already assigned to the SELECTED doctor? 
  // Or just show all? Usually we filter out patients who are already assigned to *someone* if logic dictates 1-to-1.
  // The system allows multiple assignments likely, but let's just show list.

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Assign Patient to Doctor</CardTitle>
          <CardDescription>
            Link a patient to their assigned healthcare provider for treatment continuity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {success && (
            <Alert className="mb-6 border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <AlertDescription className="text-green-800 dark:text-green-200">
                Patient successfully assigned to doctor!
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleAssign} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Select Doctor *</Label>
                <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id.toString()}>
                        D-{doctor.id} | {doctor.user.firstName} {doctor.user.lastName} ({doctor.specialization})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Select Patient *</Label>
                <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients
                      .map((patient) => (
                        <SelectItem key={patient.id} value={patient.id.toString()}>
                          {patient.user.firstName} {patient.user.lastName} ({patient.upi})
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" disabled={isLoading || !selectedDoctor || !selectedPatient}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Assigning...
                </>
              ) : (
                "Assign Patient"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Assignments</CardTitle>
          <CardDescription>View and manage existing patient-doctor assignments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>UPI</TableHead>
                  <TableHead>Assigned Doctor</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assignments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">
                      No assignments found.
                    </TableCell>
                  </TableRow>
                ) : (
                  assignments.map((assignment) => (
                    <TableRow key={assignment.id}>
                      <TableCell className="font-medium">
                        {assignment.patient.user.firstName} {assignment.patient.user.lastName}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{assignment.patient.upi}</Badge>
                      </TableCell>
                      <TableCell>
                        Dr. {assignment.doctor.user.firstName} {assignment.doctor.user.lastName}
                        <div className="text-xs text-muted-foreground">{assignment.doctor.specialization}</div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(assignment.id)}
                        >
                          <X className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
