"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  Users,
  UserPlus,
  Stethoscope,
  FlaskConical,
  Activity,
  Building,
  Calendar,
  FileText,
  AlertCircle,
  ClipboardList,
  Upload,
  AlertTriangle,
  CheckCircle,
  QrCode,
  type LucideIcon,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  "user-plus": UserPlus,
  stethoscope: Stethoscope,
  "flask-conical": FlaskConical,
  activity: Activity,
  building: Building,
  calendar: Calendar,
  "file-text": FileText,
  "alert-circle": AlertCircle,
  "clipboard-list": ClipboardList,
  upload: Upload,
  "alert-triangle": AlertTriangle,
  "check-circle": CheckCircle,
  "qr-code": QrCode,
}

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  iconName: string
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

export function StatsCard({ title, value, description, iconName, trend, className }: StatsCardProps) {
  const Icon = iconMap[iconName] || Activity

  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {(description || trend) && (
          <p className="text-xs text-muted-foreground mt-1">
            {trend && (
              <span className={cn("font-medium", trend.isPositive ? "text-green-600" : "text-red-600")}>
                {trend.isPositive ? "+" : ""}
                {trend.value}%
              </span>
            )}
            {trend && description && " "}
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
