"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Stethoscope } from "lucide-react"
import { DiagnosisCard, DetailedDiagnosis } from "@/components/diagnosis/diagnosis-card"
import { ScrollArea } from "@/components/ui/scroll-area"

interface HealthRecordsProps {
  diagnoses: DetailedDiagnosis[]
}

export function HealthRecords({ diagnoses }: HealthRecordsProps) {
  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <CardTitle className="text-2xl font-bold flex items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              Detailed Medical History
            </CardTitle>
            <CardDescription className="text-base mt-1">
              Chronological record of all diagnoses and treatments. Click on any card for full details.
            </CardDescription>
          </div>
          <div className="hidden md:flex gap-2">
            <Badge variant="outline" className="h-8 px-3 gap-1">
              <div className="h-2 w-2 rounded-full bg-red-500" /> Active
            </Badge>
            <Badge variant="outline" className="h-8 px-3 gap-1">
              <div className="h-2 w-2 rounded-full bg-blue-500" /> Ongoing
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0">
        <div className="space-y-4">
          {diagnoses.map((diagnosis) => (
            <DiagnosisCard key={diagnosis.id} diagnosis={diagnosis} />
          ))}
        </div>

      </CardContent>
    </Card>
  )
}
