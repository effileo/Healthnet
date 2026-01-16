"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HealthNetLogo } from "@/components/icons"
import {
  LayoutDashboard,
  Users,
  UserCog,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Stethoscope,
  FlaskConical,
  Calendar,
  Activity,
  QrCode,
  ClipboardList,
  Building,
} from "lucide-react"
import type { UserRole } from "@/lib/types"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useAuth } from "@/components/auth/auth-provider"

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children?: { title: string; href: string }[]
}

const adminNavItems: NavItem[] = [
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
  {
    title: "User Management",
    href: "/admin/users",
    icon: Users,
    children: [
      { title: "All Users", href: "/admin/users" },
      { title: "Register Patient", href: "/admin/users/register-patient" },
      { title: "Register Doctor", href: "/admin/users/register-doctor" },
    ],
  },
  { title: "Assignments", href: "/admin/assignments", icon: UserCog },
  { title: "Facilities", href: "/admin/facilities", icon: Building },
  { title: "Audit Logs", href: "/admin/audit-logs", icon: FileText },
  { title: "Settings", href: "/admin/settings", icon: Settings },
]

const doctorNavItems: NavItem[] = [
  { title: "Dashboard", href: "/doctor", icon: LayoutDashboard },
  { title: "My Patients", href: "/doctor/patients", icon: Users },
  { title: "Appointments", href: "/doctor/appointments", icon: Calendar },
  { title: "Lab Results", href: "/doctor/lab-results", icon: FlaskConical },
  { title: "Diagnoses", href: "/doctor/diagnoses", icon: ClipboardList },
  { title: "Settings", href: "/doctor/settings", icon: Settings },
]

const patientNavItems: NavItem[] = [
  { title: "Dashboard", href: "/patient", icon: LayoutDashboard },
  { title: "Health Records", href: "/patient/records", icon: FileText },
  { title: "Lab Results", href: "/patient/lab-results", icon: FlaskConical },
  { title: "Appointments", href: "/patient/appointments", icon: Calendar },
  { title: "Emergency Info", href: "/patient/emergency-info", icon: Activity },
  { title: "My QR Code", href: "/patient/qr-code", icon: QrCode },
  { title: "Profile", href: "/patient/profile", icon: UserCog },
]


const navItemsByRole: Record<UserRole, NavItem[]> = {
  admin: adminNavItems,
  doctor: doctorNavItems,
  patient: patientNavItems,
}

const roleLabels: Record<UserRole, { title: string; icon: React.ComponentType<{ className?: string }> }> = {
  admin: { title: "Administrator", icon: UserCog },
  doctor: { title: "Doctor", icon: Stethoscope },
  patient: { title: "Patient", icon: Users },
}

interface SidebarProps {
  role: UserRole
  userName?: string
}

export function Sidebar({ role, userName = "User" }: SidebarProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [openItems, setOpenItems] = useState<string[]>([])

  const navItems = navItemsByRole[role]
  const roleInfo = roleLabels[role]

  const displayUserName = user ? `${user.firstName} ${user.lastName}` : userName

  const toggleItem = (title: string) => {
    setOpenItems((prev) => (prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]))
  }

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault()
    logout()
  }

  const NavContent = () => (
    <div className="flex h-full flex-col text-white">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-blue-600 dark:border-slate-800 px-4">
        <HealthNetLogo className="h-8 w-8 text-white" />
        <span className="text-lg font-bold">HealthNet</span>
      </div>

      {/* User Info */}
      <div className="border-b border-blue-600 dark:border-slate-800 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white">
            <roleInfo.icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium">{displayUserName}</p>
            <p className="text-xs text-blue-200 dark:text-slate-400">{roleInfo.title}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {navItems.map((item) =>
            item.children ? (
              <Collapsible key={item.title} open={openItems.includes(item.title)}>
                <CollapsibleTrigger asChild>
                  <button
                    onClick={() => toggleItem(item.title)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      pathname.startsWith(item.href)
                        ? "bg-blue-800 dark:bg-slate-800 text-white"
                        : "text-blue-100 dark:text-slate-400 hover:bg-blue-600 dark:hover:bg-slate-800/50 hover:text-white",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      {item.title}
                    </div>
                    <ChevronDown
                      className={cn("h-4 w-4 transition-transform", openItems.includes(item.title) && "rotate-180")}
                    />
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <ul className="ml-6 mt-1 space-y-1 border-l border-blue-500/30 dark:border-slate-800 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className={cn(
                            "block rounded-lg px-3 py-2 text-sm transition-colors",
                            pathname === child.href
                              ? "bg-blue-800 dark:bg-slate-800 text-white"
                              : "text-blue-200 dark:text-slate-400 hover:bg-blue-600 dark:hover:bg-slate-800/50 hover:text-white",
                          )}
                          onClick={() => setIsMobileOpen(false)}
                        >
                          {child.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-blue-800 dark:bg-slate-800 text-white"
                      : "text-blue-100 dark:text-slate-400 hover:bg-blue-600 dark:hover:bg-slate-800/50 hover:text-white",
                  )}
                  onClick={() => setIsMobileOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.title}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>

      {/* Logout */}
      <div className="border-t border-blue-600 dark:border-slate-800 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-blue-100 dark:text-slate-400 hover:bg-blue-600 dark:hover:bg-slate-800/50 hover:text-white transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed left-4 top-4 z-50 md:hidden"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen w-64 bg-blue-700 dark:bg-slate-900 transition-transform md:translate-x-0 border-r border-blue-800 dark:border-slate-800",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <NavContent />
      </aside>
    </>
  )
}
