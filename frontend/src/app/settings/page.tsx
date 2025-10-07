'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { useSession } from 'next-auth/react'
import { User, Bell, Shield, Palette, Globe, Database, Home, Settings } from 'lucide-react'

export default function SettingsPage() {
  const { data: session } = useSession()
  const userRole = session?.user?.role || 'patient'

  const navigation = [
    { name: 'Dashboard', href: `/dashboard/${userRole}`, icon: <Home className="h-4 w-4" /> },
    { name: 'Profile', href: '/profile', icon: <User className="h-4 w-4" /> },
    { name: 'Settings', href: '/settings', icon: <Settings className="h-4 w-4" />, current: true },
  ]

  return (
    <DashboardLayout
      title="Settings"
      description="Manage your account preferences and system configuration"
      navigation={navigation}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account preferences and system configuration
          </p>
        </div>

        {/* Settings Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Profile Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile Settings
              </CardTitle>
              <CardDescription>Update your personal information and preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="Enter your first name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Enter your last name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Enter your email" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="Enter your phone number" />
              </div>
              <Button>Save Profile</Button>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Configure how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive updates via email</p>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">SMS Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive alerts via SMS</p>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">Browser push notifications</p>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
              {(userRole === 'doctor' || userRole === 'pharmacy' || userRole === 'hospital') && (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Critical Alerts</p>
                    <p className="text-sm text-muted-foreground">Urgent medical notifications</p>
                  </div>
                  <Button size="sm">Always On</Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security & Privacy
              </CardTitle>
              <CardDescription>Manage your account security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input id="currentPassword" type="password" placeholder="Enter current password" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" placeholder="Enter new password" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input id="confirmPassword" type="password" placeholder="Confirm new password" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Add extra security to your account</p>
                </div>
                <Button variant="outline" size="sm">Setup</Button>
              </div>
              <Button>Update Password</Button>
            </CardContent>
          </Card>

          {/* Appearance Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Appearance
              </CardTitle>
              <CardDescription>Customize the look and feel of your dashboard</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label>Theme</Label>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Light</Button>
                  <Button variant="outline" size="sm">Dark</Button>
                  <Button size="sm">System</Button>
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Language</Label>
                <div className="flex gap-2">
                  <Button size="sm">English</Button>
                  <Button variant="outline" size="sm">Spanish</Button>
                  <Button variant="outline" size="sm">French</Button>
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Timezone</Label>
                <Input placeholder="Select your timezone" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Role-Specific Settings */}
        {userRole === 'supplier' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Supplier Settings
              </CardTitle>
              <CardDescription>Configure supplier-specific preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input id="companyName" placeholder="Enter your company name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="licenseNumber">License Number</Label>
                <Input id="licenseNumber" placeholder="Enter your license number" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="businessAddress">Business Address</Label>
                <Input id="businessAddress" placeholder="Enter your business address" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Auto-Accept Orders</p>
                  <p className="text-sm text-muted-foreground">Automatically accept orders under $1000</p>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
              <Button>Save Supplier Settings</Button>
            </CardContent>
          </Card>
        )}

        {userRole === 'pharmacy' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Pharmacy Settings
              </CardTitle>
              <CardDescription>Configure pharmacy-specific preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="pharmacyName">Pharmacy Name</Label>
                <Input id="pharmacyName" placeholder="Enter your pharmacy name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="pharmacyLicense">Pharmacy License</Label>
                <Input id="pharmacyLicense" placeholder="Enter your pharmacy license" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="operatingHours">Operating Hours</Label>
                <Input id="operatingHours" placeholder="e.g., 9:00 AM - 9:00 PM" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Low Stock Alerts</p>
                  <p className="text-sm text-muted-foreground">Get notified when inventory is low</p>
                </div>
                <Button size="sm">Enabled</Button>
              </div>
              <Button>Save Pharmacy Settings</Button>
            </CardContent>
          </Card>
        )}

        {userRole === 'doctor' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Medical Practice Settings
              </CardTitle>
              <CardDescription>Configure medical practice preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="medicalLicense">Medical License Number</Label>
                <Input id="medicalLicense" placeholder="Enter your medical license" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="specialty">Specialty</Label>
                <Input id="specialty" placeholder="Enter your medical specialty" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="clinicAddress">Clinic Address</Label>
                <Input id="clinicAddress" placeholder="Enter your clinic address" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">AI Prescription Assistance</p>
                  <p className="text-sm text-muted-foreground">Get AI-powered prescription recommendations</p>
                </div>
                <Button size="sm">Enabled</Button>
              </div>
              <Button>Save Medical Settings</Button>
            </CardContent>
          </Card>
        )}

        {userRole === 'admin' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                System Administration
              </CardTitle>
              <CardDescription>Configure system-wide settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">System Maintenance Mode</p>
                  <p className="text-sm text-muted-foreground">Enable maintenance mode for updates</p>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">User Registration</p>
                  <p className="text-sm text-muted-foreground">Allow new user registrations</p>
                </div>
                <Button size="sm">Enabled</Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">AI Services</p>
                  <p className="text-sm text-muted-foreground">Enable AI-powered features</p>
                </div>
                <Button size="sm">Enabled</Button>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="backupFrequency">Backup Frequency</Label>
                <Input id="backupFrequency" placeholder="e.g., Daily, Weekly" />
              </div>
              <Button>Save System Settings</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}