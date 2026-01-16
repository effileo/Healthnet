import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export function DashboardSkeleton() {
    return (
        <div className="flex flex-col min-h-screen bg-muted/10">
            {/* Header Skeleton */}
            <div className="bg-background border-b px-6 py-4">
                <div className="flex flex-col gap-2">
                    <Skeleton className="h-8 w-64" />
                    <Skeleton className="h-4 w-96" />
                </div>
            </div>

            <div className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
                {/* Stats Grid Skeleton */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((i) => (
                        <Card key={i}>
                            <CardContent className="p-6 flex items-center gap-4">
                                <Skeleton className="h-12 w-12 rounded-full" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-24" />
                                    <Skeleton className="h-6 w-12" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Main Content Area Skeleton */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            <Card className="shadow-md">
                                <CardHeader className="bg-primary/5 pb-4">
                                    <Skeleton className="h-6 w-32" />
                                </CardHeader>
                                <CardContent className="pt-6">
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-4">
                                            <Skeleton className="h-16 w-16 rounded-xl" />
                                            <div className="space-y-2 flex-1">
                                                <Skeleton className="h-5 w-3/4" />
                                                <Skeleton className="h-4 w-1/2" />
                                            </div>
                                        </div>
                                        <Skeleton className="h-10 w-full" />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="shadow-md">
                                <CardHeader className="bg-accent/5 pb-4">
                                    <Skeleton className="h-6 w-32" />
                                </CardHeader>
                                <CardContent className="pt-6">
                                    <div className="space-y-4">
                                        <Skeleton className="h-24 w-full rounded-xl" />
                                        <Skeleton className="h-10 w-full" />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Quick Actions Skeleton */}
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                            {[1, 2, 3, 4].map((i) => (
                                <Skeleton key={i} className="h-32 w-full rounded-xl" />
                            ))}
                        </div>
                    </div>

                    {/* Sidebar Skeleton */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader className="items-center pb-2">
                                <Skeleton className="h-12 w-12 rounded-full mb-4" />
                                <Skeleton className="h-6 w-48" />
                            </CardHeader>
                            <CardContent className="space-y-6 pt-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <Skeleton className="h-20 w-full rounded-xl" />
                                    <Skeleton className="h-20 w-full rounded-xl" />
                                </div>
                                <Skeleton className="h-24 w-full rounded-xl" />
                                <div className="pt-2 flex flex-col gap-3">
                                    <Skeleton className="h-10 w-full" />
                                    <Skeleton className="h-10 w-full" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
