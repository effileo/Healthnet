"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
    Settings,
    Shield,
    Globe,
    Lock,
    Save,
    RotateCcw,
    Server,
    Clock,
    CheckCircle,
    KeyRound
} from "lucide-react"
import { ChangePasswordForm } from "@/components/dashboard/change-password-form"

export default function AdminSettings() {
    return (
        <div className="flex flex-col min-h-screen bg-muted/10">
            <DashboardHeader
                title="System Settings"
                subtitle="Configure national health network parameters and security protocols."
            />

            <div className="p-4 md:p-6 space-y-8 max-w-[1000px] mx-auto w-full">
                {/* Unified System Configuration */}
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

                    {/* General System Config */}
                    <Card className="shadow-lg border-border/50 overflow-hidden">
                        <CardHeader className="bg-muted/30 border-b">
                            <CardTitle className="flex items-center gap-2 text-xl">
                                <Settings className="h-5 w-5 text-primary" />
                                Network Identity & Access
                            </CardTitle>
                            <CardDescription>Core system identification and registration protocols</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6 pt-6">
                            <div className="grid gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="sys-name" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Network Instance Name</Label>
                                    <div className="relative">
                                        <Server className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="sys-name" defaultValue="HealthNet Ethiopia - Central Cluster" className="pl-10 h-11 transition-all focus:ring-2 focus:ring-primary/20" />
                                    </div>
                                </div>
                            </div>

                            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

                            <div className="p-4 rounded-xl bg-muted/20 border border-border/40 transition-colors hover:bg-muted/30">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5 mr-2">
                                        <Label className="text-base font-bold">Maintenance Mode</Label>
                                        <p className="text-xs text-muted-foreground">Restrict public access for scheduled updates</p>
                                    </div>
                                    <Switch />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="bg-muted/30 border-t flex flex-col sm:flex-row justify-end gap-3 p-4">
                            <Button variant="ghost" size="sm" className="w-full sm:w-auto gap-2 text-muted-foreground hover:text-foreground italic">
                                <RotateCcw className="h-4 w-4" /> Discard Changes
                            </Button>
                            <Button size="sm" className="w-full sm:w-auto gap-2 font-bold px-6 bg-primary hover:bg-primary/90 shadow-md transition-all active:scale-95">
                                <Save className="h-4 w-4" /> Save Instance Config
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Security Standards */}
                    <Card className="shadow-lg border-border/50">
                        <CardHeader className="border-b bg-muted/10">
                            <CardTitle className="flex items-center gap-2 text-xl">
                                <Shield className="h-5 w-5 text-primary" />
                                Security Standards
                            </CardTitle>
                            <CardDescription>Authentication and encryption protocols</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-8 pt-6">
                            <div className="space-y-4">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <Label className="font-bold flex items-center gap-2 text-base">
                                        <Lock className="h-4 w-4 text-primary" />
                                        Minimum Password Complexity
                                    </Label>
                                    <Badge variant="outline" className="w-fit bg-primary/5 text-primary border-primary/20 flex items-center gap-1.5 px-3 py-1">
                                        <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                                        Active Policy
                                    </Badge>
                                </div>
                                <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 relative overflow-hidden group transition-all hover:bg-primary/[0.07]">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="space-y-1">
                                            <p className="font-bold text-primary flex items-center gap-2">
                                                Standard Protocol
                                                <CheckCircle className="h-4 w-4" />
                                            </p>
                                            <p className="text-sm text-primary/70 leading-relaxed">
                                                8+ characters, mixed case, and alphanumeric requirements. Mandatory for all health provider accounts to ensure data sovereignty and protection.
                                            </p>
                                        </div>
                                        <div className="hidden md:block shrink-0">
                                            <Shield className="h-8 w-8 text-primary opacity-20" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 rounded-xl border border-border/40 bg-muted/10 gap-4">
                                <div className="space-y-1">
                                    <Label className="text-base font-bold flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-primary" />
                                        Automatic Session Timeout
                                    </Label>
                                    <p className="text-sm text-muted-foreground italic">Force logout inactive connections after 15 mins</p>
                                </div>
                                <Switch defaultChecked className="shrink-0" />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Compliance & Regionality */}
                    <Card className="shadow-md border-border/50 bg-gradient-to-br from-background to-muted/20">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl font-bold">
                                <Globe className="h-5 w-5 text-muted-foreground" />
                                Regional Data Sovereignty
                            </CardTitle>
                            <CardDescription>Inter-facility access control policies</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-2xl bg-muted/40 p-6 border border-dashed border-border/60 flex flex-col items-center text-center space-y-3">
                                <div className="h-10 w-10 rounded-full bg-background border flex items-center justify-center text-muted-foreground shadow-inner">
                                    <Globe className="h-5 w-5 opacity-50" />
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                                    Regional access control is managed at the <span className="font-bold text-foreground">Federal Architecture Layer</span>.
                                    Local overrides are currently locked for consistency.
                                </p>
                                <Button variant="link" className="text-xs text-primary font-bold uppercase tracking-widest">
                                    View Federal Directives
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Account Security - Personal Password Change */}
                    <ChangePasswordForm />
                </div>
            </div>
        </div>
    )
}
