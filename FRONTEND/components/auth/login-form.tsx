"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertCircleIcon } from "@/components/icons"
import { Eye, EyeOff, Loader2, ShieldCheck, ArrowRight, User, Mail, Lock } from "lucide-react"
import type { UserRole } from "@/lib/types"
import { useAuth } from "./auth-provider"

export function LoginForm() {
  const router = useRouter()
  const { login } = useAuth()
  const [userName, setUserName] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<UserRole | "">("")
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!userName || !password || !role) {
      setError("Please fill in all fields")
      return
    }

    // Use the global auth login function
    setIsLoading(true)
    try {
      await login(userName, role as UserRole, password)
      // Navigation is now handled inside AuthProvider but we can handle it here if we want more control.
      // For now, AuthProvider handles the crash.
    } catch (err: any) {
      console.error("❌ LOGIN ERROR:", err);
      if (err.response) {
        console.error("Response Data:", err.response.data);
        console.error("Response Status:", err.response.status);
      } else if (err.request) {
        console.error("No Response Received. Request:", err.request);
      } else {
        console.error("Error Message:", err.message);
      }
      setError("Invalid credentials or server error")
      setIsLoading(false)
    }
    // We don't set loading back to false on success to prevent UI flicker before redirect
  }

  return (
    <Card className="w-full border-none shadow-xl bg-white/50 backdrop-blur-xl dark:bg-card/50 ring-1 ring-border/20">
      <CardHeader className="text-center space-y-2 pb-8">
        <CardTitle className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Welcome Back</CardTitle>
        <CardDescription className="text-base">Sign in to your HealthNet workspace</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2 border-none bg-destructive/10 text-destructive font-semibold">
              <AlertCircleIcon className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            {/* Role Select */}
            <div className="space-y-1.5">
              <Label htmlFor="role" className="text-xs font-bold uppercase text-muted-foreground tracking-wider ml-1">Account Type</Label>
              <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                <SelectTrigger id="role" className="h-12 bg-muted/40 border-transparent hover:bg-muted/60 focus:bg-background transition-colors font-medium">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Select your role" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Administrator</SelectItem>
                  <SelectItem value="doctor">Doctor</SelectItem>
                  <SelectItem value="patient">Patient</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* User ID */}
            <div className="space-y-1.5">
              <Label htmlFor="userId" className="text-xs font-bold uppercase text-muted-foreground tracking-wider ml-1">User ID</Label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-5 w-5 text-muted-foreground/50" />
                <Input
                  id="userId"
                  type="text"
                  placeholder="e.g. PA-1234 or DR-5678"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="h-12 pl-11 bg-muted/40 border-transparent hover:bg-muted/60 focus:bg-background transition-all"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" title="Enter Password" className="text-xs font-bold uppercase text-muted-foreground tracking-wider ml-1">Password</Label>
                <Link href="/forgot-password" title="Restore password" className="text-xs font-semibold text-blue-600 hover:text-blue-500 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-muted-foreground/50" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 pl-11 pr-10 bg-muted/40 border-transparent hover:bg-muted/60 focus:bg-background transition-all"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 pt-2">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
            />
            <Label htmlFor="remember" className="text-sm font-medium leading-none cursor-pointer">
              Remember my session
            </Label>
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-base font-bold bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Wait...
              </>
            ) : (
              <span className="flex items-center gap-2">
                Sign In <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-4 text-center text-sm border-t bg-muted/20 py-6 text-muted-foreground rounded-b-xl">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-blue-600" />
          <span className="font-semibold text-xs uppercase tracking-wide">Secure AES-256 Connection</span>
        </div>
      </CardFooter>
    </Card>
  )
}

