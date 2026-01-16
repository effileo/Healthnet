"use client"

import { useState, useEffect } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Building, MapPin, Users, Phone, Loader2 } from "lucide-react"
import api from "@/lib/api"

interface Facility {
    id: number
    name: string
    facilityType: string
    region: string
    locationAddress: string
    contactPhone: string
    _count: {
        doctorFacilities: number
        admins: number
    }
}

export default function FacilitiesPage() {
    const [facilities, setFacilities] = useState<Facility[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchFacilities = async () => {
            try {
                const response = await api.get("/admin/facilities")
                setFacilities(response.data)
            } catch (error) {
                console.error("Failed to fetch facilities", error)
            } finally {
                setLoading(false)
            }
        }
        fetchFacilities()
    }, [])

    return (
        <div className="flex flex-col">
            <DashboardHeader title="Health Facilities" subtitle="Manage healthcare centers in the network" />

            <div className="p-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Networked Facilities</CardTitle>
                        <CardDescription>All healthcare providers connected to the HealthNet ecosystem</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="flex justify-center py-12">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        ) : facilities.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No facilities found.
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Facility Name</TableHead>
                                            <TableHead>Type</TableHead>
                                            <TableHead>Location</TableHead>
                                            <TableHead>Staff</TableHead>
                                            <TableHead>Contact</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {facilities.map((fac) => (
                                            <TableRow key={fac.id}>
                                                <TableCell className="font-bold">
                                                    <div className="flex items-center gap-2">
                                                        <Building className="h-4 w-4 text-primary" />
                                                        {fac.name}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{fac.facilityType}</Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <MapPin className="h-3 w-3 text-muted-foreground" />
                                                        {fac.region}, {fac.locationAddress}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex flex-col gap-1">
                                                        <div className="flex items-center gap-1 text-xs">
                                                            <Users className="h-3 w-3" />
                                                            {fac._count.doctorFacilities} Doctors
                                                        </div>
                                                        <div className="text-[10px] text-muted-foreground">
                                                            {fac._count.admins} Admins
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2 text-sm italic">
                                                        <Phone className="h-3 w-3" />
                                                        {fac.contactPhone || "No phone"}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
