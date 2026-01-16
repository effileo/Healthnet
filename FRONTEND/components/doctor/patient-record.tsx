"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { FileText, FlaskConical, AlertCircle, Calendar, Download, Loader2 } from "lucide-react"
import Link from "next/link"
import { DiagnosisCard, DetailedDiagnosis } from "@/components/diagnosis/diagnosis-card"
import { useEffect, useState, useCallback } from "react"
import api from "@/lib/api"
import { toast } from "sonner"

interface PatientRecordProps {
  patientId: string
}

interface Patient {
  id: number
  name: string
  upi: string
  age: number
  gender: string
  dob: string
  bloodType: string
  phone: string
  email: string
  address: string
  allergies: string | null
  chronicDiseases: string | null
  user?: {
    firstName: string
    lastName: string
  }
  emergencyContact?: {
    contactName: string
    contactPhone: string
  }
  insurance?: {
    status: string
    provider: string
  }
}

export function PatientRecord({ patientId }: PatientRecordProps) {
  const [patient, setPatient] = useState<Patient | null>(null)
  const [diagnoses, setDiagnoses] = useState<any[]>([])
  const [labResults, setLabResults] = useState<any[]>([])
  const [appointments, setAppointments] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchPatientData = useCallback(async () => {
    setIsLoading(true)
    try {
      // 1. Fetch Patient Profile (Primary)
      try {
        const patientRes = await api.get(`patients/${patientId}`)
        setPatient(patientRes.data.patient)
      } catch (err) {
        console.error("Critical error fetching patient profile", err)
        toast.error("Could not load patient profile")
        setPatient(null)
      }

      // 2. Fetch Supplementary Data (Parallel but independent)
      api.get(`patients/${patientId}/diagnoses`)
        .then(res => {
          const rawDiagnoses = res.data.data || res.data || []
          const transformedDiagnoses = rawDiagnoses.map((d: any) => ({
            id: d.id,
            diagnosis_id: `DIAG-${d.id}`,
            disease_name: d.disease_name,
            symptoms: d.symptoms,
            medications: d.medications,
            suggestions: d.suggestions,
            conclusion: d.conclusion,
            doctor_id: d.doctorId || d.doctor?.id || '',
            doctor_name: d.doctor?.user ? `${d.doctor.user.firstName} ${d.doctor.user.lastName}` : 'Unknown Doctor',
            facility_id: d.facilityId || d.facility?.id,
            date: d.createdAt || new Date().toISOString(),
            status: 'active' as const,
            emergency_visible: d.emergencyVisibilty || false
          }))
          setDiagnoses(transformedDiagnoses)
        })
        .catch(err => console.error("Failed to load diagnoses", err))

      api.get(`patients/${patientId}/lab-results`)
        .then(res => setLabResults(res.data.data || res.data || []))
        .catch(err => console.error("Failed to load lab results", err))

      api.get(`patients/${patientId}/appointments`)
        .then(res => setAppointments(res.data.data || res.data || []))
        .catch(err => console.error("Failed to load appointments", err))

    } catch (err) {
      console.error("Unexpected error in fetchPatientData", err)
    } finally {
      setIsLoading(false)
    }
  }, [patientId])

  useEffect(() => {
    fetchPatientData()
  }, [fetchPatientData])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!patient) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Patient not found</p>
      </div>
    )
  }

  // Safely extract patient data
  const patientName = patient.user ? `${patient.user.firstName} ${patient.user.lastName}` : 'Unknown Patient'
  const patientInitials = patientName.split(" ").map((n) => n[0]).join("")
  const allergiesList = Array.isArray(patient.allergies)
    ? patient.allergies.map((a: any) => a.allergey || a.allergy || a.name || "")
    : (typeof patient.allergies === 'string' ? patient.allergies.split(',').map((a: string) => a.trim()) : [])

  const rawChronic = patient.chronicDiseases || (patient as any).emergencyInfo?.chronicDiseases
  const chronicDiseasesList = Array.isArray(rawChronic)
    ? rawChronic.map((d: any) => d.name || d)
    : (typeof rawChronic === 'string' ? rawChronic.split(',').map((d: string) => d.trim()) : [])

  const formatBloodType = (bt: string | undefined | null) => {
    if (!bt) return 'N/A';
    const mapping: Record<string, string> = {
      'A_POS': 'A+', 'A_NEG': 'A-', 'B_POS': 'B+', 'B_NEG': 'B-',
      'AB_POS': 'AB+', 'AB_NEG': 'AB-', 'O_POS': 'O+', 'O_NEG': 'O-',
      'A+': 'A+', 'A-': 'A-', 'B+': 'B+', 'B-': 'B-', 'AB+': 'AB+', 'AB-': 'AB-', 'O+': 'O+', 'O-': 'O-'
    };
    return mapping[bt] || bt;
  };

  return (
    <div className="space-y-6">
      {/* Patient Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {patientInitials}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold">{patientName}</h2>
                <p className="text-muted-foreground">
                  <Badge variant="outline" className="mr-2">
                    {patient.upi}
                  </Badge>
                  {patient.age} years • {patient.gender} • Blood Type: {formatBloodType(patient.bloodType || (patient as any).emergencyInfo?.bloodType)}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  DOB: {new Date(patient.dob).toLocaleDateString()} • Phone: {patient.phone || patient.user?.phone || 'N/A'}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button asChild>
                <Link href={`/doctor/patients/${patientId}/add-diagnosis`}>
                  <FileText className="mr-2 h-4 w-4" />
                  Add Diagnosis
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={`/doctor/appointments/new?patient=${patientId}`}>
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule
                </Link>
              </Button>
            </div>
          </div>

          {/* Emergency Info Alert */}
          {(allergiesList.length > 0 || chronicDiseasesList.length > 0) && (
            <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                <span className="font-semibold">Critical Information</span>
              </div>
              <div className="mt-2 grid gap-4 md:grid-cols-2">
                {allergiesList.length > 0 && (
                  <div>
                    <p className="text-sm font-medium">Allergies:</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {allergiesList.map((allergy) => (
                        <Badge key={allergy} variant="destructive">
                          {allergy}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                {chronicDiseasesList.length > 0 && (
                  <div>
                    <p className="text-sm font-medium">Chronic Conditions:</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {chronicDiseasesList.map((disease) => (
                        <Badge key={disease} variant="secondary">
                          {disease}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tabs for different record sections */}
      <Tabs defaultValue="diagnoses" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="diagnoses">Diagnoses</TabsTrigger>
          <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="info">Patient Info</TabsTrigger>
        </TabsList>

        <TabsContent value="diagnoses">
          <Card>
            <CardHeader>
              <CardTitle>Diagnosis History</CardTitle>
              <CardDescription>Complete record of diagnoses and treatments</CardDescription>
            </CardHeader>
            <CardContent>
              {diagnoses.length > 0 ? (
                <div className="space-y-4">
                  {diagnoses.map((diagnosis) => (
                    <DiagnosisCard
                      key={diagnosis.id}
                      diagnosis={diagnosis}
                      baseUrl="/doctor/records"
                      showDelete={true}
                      onDeleted={fetchPatientData}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No diagnoses recorded yet</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lab-results">
          <Card>
            <CardHeader>
              <CardTitle>Laboratory Results</CardTitle>
              <CardDescription>All uploaded lab test results</CardDescription>
            </CardHeader>
            <CardContent>
              {labResults.length > 0 ? (
                <div className="space-y-4">
                  {labResults.map((result) => (
                    <div key={result.id} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          <FlaskConical className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{result.testType || 'Lab Test'}</h4>
                          <p className="text-sm text-muted-foreground">
                            {result.testDate ? new Date(result.testDate).toLocaleDateString() : 'Date N/A'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {result.filePath && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={async (e) => {
                              e.preventDefault();
                              try {
                                // Use 127.0.0.1 to avoid some localhost issues, or keep localhost if CORS allows
                                const fileUrl = `http://localhost:8000/${result.filePath.replace(/\\/g, "/")}`;
                                const response = await fetch(fileUrl);
                                if (!response.ok) throw new Error("File not found");

                                const blob = await response.blob();
                                const url = window.URL.createObjectURL(blob);
                                const link = document.createElement('a');
                                link.href = url;
                                const filename = result.filePath.split(/[\\/]/).pop() || 'result.pdf';
                                link.setAttribute('download', filename);
                                document.body.appendChild(link);
                                link.click();
                                link.remove();
                                window.URL.revokeObjectURL(url);
                              } catch (err) {
                                console.error('Download failed:', err);
                                toast.error("Failed to download file");
                              }
                            }}
                            className="text-primary hover:text-primary/80"
                          >
                            <Download className="mr-2 h-4 w-4" />
                            Download Result
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No lab results available</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appointments">
          <Card>
            <CardHeader>
              <CardTitle>Appointment History</CardTitle>
              <CardDescription>Past and upcoming appointments</CardDescription>
            </CardHeader>
            <CardContent>
              {appointments.length > 0 ? (
                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          <Calendar className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{appointment.reason || 'General Consultation'}</h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(appointment.startTime).toLocaleDateString()} at {new Date(appointment.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      <Badge variant={appointment.status === "SCHEDULED" ? "default" : "secondary"}>
                        {appointment.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No appointments scheduled</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="info">
          <Card>
            <CardHeader>
              <CardTitle>Patient Information</CardTitle>
              <CardDescription>Personal and contact details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Full Name</p>
                    <p>{patientName || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Date of Birth</p>
                    <p>{patient.dob ? new Date(patient.dob).toLocaleDateString() : 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Gender</p>
                    <p>{patient.gender || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Blood Type</p>
                    <p>{formatBloodType(patient.bloodType || (patient as any).emergencyInfo?.bloodType)}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Phone</p>
                    <p>{patient.phone || (patient.user as any)?.phone || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Email</p>
                    <p>{patient.email || (patient.user as any)?.email || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Address</p>
                    <p>{patient.address || 'N/A'}</p>
                  </div>
                  {(patient.emergencyContact || (patient as any).emergencyInfo) && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Emergency Contact</p>
                      <p>
                        {patient.emergencyContact?.name || (patient as any).emergencyInfo?.emergencyContactName || 'N/A'} -
                        {patient.emergencyContact?.phone || (patient as any).emergencyInfo?.emergencyContactPhone || 'N/A'}
                      </p>
                    </div>
                  )}
                </div>
                {patient.insurance && (
                  <div className="space-y-4 md:col-span-2">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Insurance Status</p>
                      <Badge variant="default">{patient.insurance.status}</Badge>
                      <span className="ml-2 text-sm text-muted-foreground">{patient.insurance.provider}</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
