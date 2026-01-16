"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Clock, User, FileText, CheckCircle } from "lucide-react"
import Link from "next/link"

interface PendingTest {
  id: string
  patientName: string
  patientUpi: string
  testType: string
  requestedBy: string
  requestedDate: string
  priority: "routine" | "urgent" | "stat"
  sampleReceived: boolean
}

const mockPendingTests: PendingTest[] = [
  {
    id: "1",
    patientName: "Abebe Kebede",
    patientUpi: "UPI-2024-0001",
    testType: "Complete Blood Count (CBC)",
    requestedBy: "Dr. Hana Tesfaye",
    requestedDate: "2024-12-24",
    priority: "routine",
    sampleReceived: true,
  },
  {
    id: "2",
    patientName: "Sara Ahmed",
    patientUpi: "UPI-2024-0012",
    testType: "Fasting Blood Glucose",
    requestedBy: "Dr. Hana Tesfaye",
    requestedDate: "2024-12-24",
    priority: "urgent",
    sampleReceived: true,
  },
  {
    id: "3",
    patientName: "Tadesse Gemechu",
    patientUpi: "UPI-2024-0023",
    testType: "Lipid Panel",
    requestedBy: "Dr. Dawit Haile",
    requestedDate: "2024-12-23",
    priority: "routine",
    sampleReceived: false,
  },
  {
    id: "4",
    patientName: "Fatuma Hassan",
    patientUpi: "UPI-2024-0034",
    testType: "HbA1c",
    requestedBy: "Dr. Hana Tesfaye",
    requestedDate: "2024-12-24",
    priority: "stat",
    sampleReceived: true,
  },
  {
    id: "5",
    patientName: "Bekele Tadesse",
    patientUpi: "UPI-2024-0045",
    testType: "Liver Function Test",
    requestedBy: "Dr. Meron Alemu",
    requestedDate: "2024-12-23",
    priority: "urgent",
    sampleReceived: true,
  },
]

const priorityColors: Record<string, string> = {
  routine: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  urgent: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  stat: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

export function PendingTests() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sampleConfirmed, setSampleConfirmed] = useState<string[]>([])

  const filteredTests = mockPendingTests.filter(
    (test) =>
      test.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.patientUpi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.testType.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleConfirmSample = (testId: string) => {
    setSampleConfirmed([...sampleConfirmed, testId])
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Lab Tests</CardTitle>
        <CardDescription>Tests awaiting sample collection or results upload</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search tests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredTests.map((test) => (
            <div
              key={test.id}
              className={`rounded-lg border p-4 transition-colors ${test.priority === "stat" ? "border-destructive/50 bg-destructive/5" : ""}`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-semibold">{test.testType}</h4>
                      <Badge variant="secondary" className={priorityColors[test.priority]}>
                        {test.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <User className="mr-1 inline h-3 w-3" />
                      {test.patientName} ({test.patientUpi})
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <Clock className="mr-1 inline h-3 w-3" />
                      Requested: {test.requestedDate} by {test.requestedBy}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {!test.sampleReceived && !sampleConfirmed.includes(test.id) ? (
                    <Button variant="outline" size="sm" onClick={() => handleConfirmSample(test.id)}>
                      <CheckCircle className="mr-1 h-4 w-4" />
                      Confirm Sample
                    </Button>
                  ) : (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      <CheckCircle className="mr-1 h-3 w-3" />
                      Sample Received
                    </Badge>
                  )}
                  <Button size="sm" asChild>
                    <Link href={`/lab/upload?patient=${test.patientUpi}&test=${test.testType}`}>Upload Result</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {filteredTests.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No pending tests found</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
