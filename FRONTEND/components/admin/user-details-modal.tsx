"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { User, Mail, Phone, Calendar, Shield, Activity, Key, Edit2, Save, X } from "lucide-react"
import api from "@/lib/api"
import { toast } from "sonner"

interface UserDetailsModalProps {
    user: {
        id: number
        userName?: string
        firstName: string
        lastName: string
        email: string
        phone?: string
        role: string
        status: string
        createdAt: string
        passwordHash?: string
    } | null
    open: boolean
    onOpenChange: (open: boolean) => void
    onUserUpdated?: () => void
}

const roleLabels: Record<string, string> = {
    ADMIN: "Administrator",
    DOCTOR: "Doctor",
    PATIENT: "Patient",
    LAB_TECH: "Lab Technician",
    FIRST_RESPONDER: "First Responder"
}

const roleColors: Record<string, string> = {
    ADMIN: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    DOCTOR: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    PATIENT: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    LAB_TECH: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    FIRST_RESPONDER: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

export function UserDetailsModal({ user, open, onOpenChange, onUserUpdated }: UserDetailsModalProps) {
    const [isEditing, setIsEditing] = useState(false)
    const [saving, setSaving] = useState(false)
    const [editedUser, setEditedUser] = useState<any>(null)

    if (!user) return null

    const handleEdit = () => {
        setEditedUser({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone || "",
            role: user.role,
            status: user.status,
        })
        setIsEditing(true)
    }

    const handleCancel = () => {
        setIsEditing(false)
        setEditedUser(null)
    }

    const handleSave = async () => {
        try {
            setSaving(true)
            await api.patch(`/users/${user.id}`, editedUser)
            toast.success("User updated successfully")
            setIsEditing(false)
            setEditedUser(null)
            onUserUpdated?.()
            onOpenChange(false)
        } catch (error: any) {
            console.error("Failed to update user", error)
            toast.error(error.response?.data?.message || "Failed to update user")
        } finally {
            setSaving(false)
        }
    }

    const currentData = isEditing ? editedUser : user

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[550px]">
                <DialogHeader>
                    <DialogTitle>User Details</DialogTitle>
                    <DialogDescription>
                        {isEditing ? "Edit user information" : `Complete information about ${user.firstName} ${user.lastName}`}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {/* User ID & Password */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <Shield className="h-4 w-4" />
                                User ID
                            </Label>
                            <div className="text-base font-mono bg-muted px-3 py-2 rounded-md">
                                {user.userName || `USER-${user.id}`}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <Key className="h-4 w-4" />
                                Password
                            </Label>
                            <div className="text-base font-mono bg-muted px-3 py-2 rounded-md">
                                ••••••••
                            </div>
                        </div>
                    </div>

                    <Separator />

                    {/* Basic Info */}
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="firstName">First Name</Label>
                                {isEditing ? (
                                    <Input
                                        id="firstName"
                                        value={currentData.firstName}
                                        onChange={(e) => setEditedUser({ ...editedUser, firstName: e.target.value })}
                                    />
                                ) : (
                                    <div className="text-base font-semibold">{currentData.firstName}</div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="lastName">Last Name</Label>
                                {isEditing ? (
                                    <Input
                                        id="lastName"
                                        value={currentData.lastName}
                                        onChange={(e) => setEditedUser({ ...editedUser, lastName: e.target.value })}
                                    />
                                ) : (
                                    <div className="text-base font-semibold">{currentData.lastName}</div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                Email
                            </Label>
                            {isEditing ? (
                                <Input
                                    id="email"
                                    type="email"
                                    value={currentData.email}
                                    onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                                />
                            ) : (
                                <div className="text-base">{currentData.email}</div>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="phone" className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                Phone
                            </Label>
                            {isEditing ? (
                                <Input
                                    id="phone"
                                    value={currentData.phone}
                                    onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                                />
                            ) : (
                                <div className="text-base">{currentData.phone || "Not provided"}</div>
                            )}
                        </div>
                    </div>

                    <Separator />

                    {/* Role & Status */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="role" className="flex items-center gap-2">
                                <Activity className="h-4 w-4 text-muted-foreground" />
                                Role
                            </Label>
                            {isEditing ? (
                                <Select value={currentData.role} onValueChange={(val) => setEditedUser({ ...editedUser, role: val })}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ADMIN">Administrator</SelectItem>
                                        <SelectItem value="DOCTOR">Doctor</SelectItem>
                                        <SelectItem value="PATIENT">Patient</SelectItem>
                                        <SelectItem value="LAB_TECH">Lab Technician</SelectItem>
                                    </SelectContent>
                                </Select>
                            ) : (
                                <Badge variant="secondary" className={roleColors[currentData.role]}>
                                    {roleLabels[currentData.role]}
                                </Badge>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            {isEditing ? (
                                <Select value={currentData.status} onValueChange={(val) => setEditedUser({ ...editedUser, status: val })}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="active">Active</SelectItem>
                                        <SelectItem value="inactive">Inactive</SelectItem>
                                    </SelectContent>
                                </Select>
                            ) : (
                                <Badge variant={currentData.status === "active" ? "default" : "secondary"}>
                                    {currentData.status}
                                </Badge>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            Created
                        </Label>
                        <div className="text-base">{new Date(user.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}</div>
                    </div>
                </div>

                <DialogFooter>
                    {isEditing ? (
                        <>
                            <Button variant="outline" onClick={handleCancel} disabled={saving}>
                                <X className="mr-2 h-4 w-4" />
                                Cancel
                            </Button>
                            <Button onClick={handleSave} disabled={saving}>
                                <Save className="mr-2 h-4 w-4" />
                                {saving ? "Saving..." : "Save Changes"}
                            </Button>
                        </>
                    ) : (
                        <Button onClick={handleEdit}>
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit User
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
