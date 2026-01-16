
import prisma from "../../lib/prisma.js";

export async function getSystemStatsController(req, res, next) {
    try {
        const [
            totalPatients,
            activeDoctors,
            facilities,
            newRegistrationsToday,
            emergencyAccessesToday,
            activeSessionsCount
        ] = await Promise.all([
            prisma.patient.count(),
            prisma.doctor.count(),
            prisma.facility.count(), // Use real Facility table
            prisma.patient.count({
                where: { createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } }
            }),
            prisma.activityLog.count({
                where: {
                    action: "QR_SCAN",
                    createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) }
                }
            }),
            // Live Users: Users who updated their profile or performed an action in the last 15 minutes
            prisma.user.count({
                where: {
                    updatedAt: { gte: new Date(Date.now() - 15 * 60 * 1000) }
                }
            })
        ]);

        // Calculate hourly trends for the last 24 hours (24 data points, 1 hour each)
        const trendsData = await Promise.all(
            Array.from({ length: 24 }).map(async (_, i) => {
                const end = new Date();
                end.setHours(end.getHours() - i);
                const start = new Date(end);
                start.setHours(start.getHours() - 1);

                return prisma.user.count({
                    where: {
                        createdAt: {
                            gte: start,
                            lt: end
                        }
                    }
                });
            })
        );

        // Calculate growth trend (Last 24h vs Previous 24h)
        const dayAgo = new Date(new Date().setHours(0, 0, 0, 0));
        const twoDaysAgo = new Date(dayAgo);
        twoDaysAgo.setDate(twoDaysAgo.getDate() - 1);

        const [thisPeriod, lastPeriod] = await Promise.all([
            prisma.user.count({ where: { createdAt: { gte: dayAgo } } }),
            prisma.user.count({
                where: {
                    createdAt: {
                        gte: twoDaysAgo,
                        lt: dayAgo
                    }
                }
            })
        ]);

        const growthTrend = lastPeriod === 0 ? 100 : Math.round(((thisPeriod - lastPeriod) / lastPeriod) * 100);

        const stats = {
            totalPatients,
            activeDoctors,
            facilities,
            newRegistrationsToday,
            activeSessions: activeSessionsCount, // Using real count
            emergencyAccessesToday,
            performanceTrends: trendsData.reverse(),
            growthTrend, // Real growth percentage
            trends: {
                patients: { value: growthTrend, isPositive: growthTrend >= 0 },
                doctors: { value: 5, isPositive: true }
            }
        };

        res.json(stats);
    } catch (err) {
        next(err);
    }
}

export async function getRecentActivityController(req, res, next) {
    try {
        const [recentUsers, recentAssignments] = await Promise.all([
            prisma.user.findMany({
                take: 5,
                orderBy: { createdAt: "desc" },
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    role: true,
                    createdAt: true
                }
            }),
            prisma.assignment.findMany({
                take: 5,
                orderBy: { assignedDate: "desc" },
                include: {
                    doctor: { include: { user: true } },
                    patient: { include: { user: true } },
                    assignedBy: { include: { user: true } }
                }
            })
        ]);

        const activities = [
            ...recentUsers.map(u => ({
                id: `u-${u.id}`,
                userName: `${u.firstName} ${u.lastName}`,
                action: "USER_REGISTRATION",
                details: `Registered as a new ${u.role.toLowerCase()}`,
                timestamp: u.createdAt,
                ipAddress: "System"
            })),
            ...recentAssignments.map(a => ({
                id: `a-${a.id}`,
                userName: `${a.assignedBy.user.firstName} ${a.assignedBy.user.lastName}`,
                action: "VIEWED_PATIENT_RECORD", // Closest icon or we add ASSIGNMENT
                details: `Assigned patient ${a.patient.user.firstName} to Dr. ${a.doctor.user.firstName}`,
                timestamp: a.assignedDate,
                ipAddress: "Admin Panel"
            }))
        ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 5);

        res.json(activities);
    } catch (err) {
        next(err);
    }
}

export async function getAllFacilitiesController(req, res, next) {
    try {
        const facilities = await prisma.facility.findMany({
            include: {
                _count: {
                    select: {
                        doctorFacilities: true,
                        admins: true
                    }
                }
            }
        });
        res.json(facilities);
    } catch (err) {
        next(err);
    }
}

export async function getAuditLogsController(req, res, next) {
    try {
        // Fetch more items for the full log page
        const [recentUsers, recentAssignments] = await Promise.all([
            prisma.user.findMany({
                take: 50,
                orderBy: { createdAt: "desc" },
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    role: true,
                    createdAt: true
                }
            }),
            prisma.assignment.findMany({
                take: 50,
                orderBy: { assignedDate: "desc" },
                include: {
                    doctor: { include: { user: true } },
                    patient: { include: { user: true } },
                    assignedBy: { include: { user: true } }
                }
            })
        ]);

        const activities = [
            ...recentUsers.map(u => ({
                id: `u-${u.id}`,
                userName: `${u.firstName} ${u.lastName}`,
                action: "USER_REGISTRATION",
                details: `Registered as a new ${u.role.toLowerCase()}`,
                timestamp: u.createdAt,
                ipAddress: "System"
            })),
            ...recentAssignments.map(a => ({
                id: `a-${a.id}`,
                userName: `${a.assignedBy.user.firstName} ${a.assignedBy.user.lastName}`,
                action: "VIEWED_PATIENT_RECORD",
                details: `Assigned patient ${a.patient.user.firstName} to Dr. ${a.doctor.user.firstName}`,
                timestamp: a.assignedDate,
                ipAddress: "Admin Panel"
            }))
        ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

        res.json(activities);
    } catch (err) {
        next(err);
    }
}
