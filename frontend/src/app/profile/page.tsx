'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { useSession } from 'next-auth/react'
import { User, Mail, Phone, MapPin, Calendar, Shield, Edit, Save, Camera, Home, Settings, BarChart3 } from 'lucide-react'
import { useState } from 'react'
import { FormField } from '@/components/ui/form-field'

export default function ProfilePage() {
  const { data: session } = useSession()
  const user = session?.user
  const userInitial = user?.name?.[0] || user?.email?.[0]?.toUpperCase() || 'U'
  const [isEditing, setIsEditing] = useState(false)
  const userRole = user?.role || 'patient'
  const [firstName, lastName] = user?.name?.split(' ') || ['John', 'Doe']

  const navigation = [
    { name: 'Dashboard', href: `/dashboard/${userRole}`, icon: <Home className="h-4 w-4" /> },
    { name: 'Profile', href: '/profile', icon: <User className="h-4 w-4" />, current: true },
    { name: 'Settings', href: '/settings', icon: <Settings className="h-4 w-4" /> },
  ]

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin': return 'destructive'
      case 'doctor': return 'default'
      case 'pharmacy': return 'secondary'
      case 'hospital': return 'outline'
      case 'supplier': return 'outline'
      default: return 'outline'
    }
  }

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case 'admin': return 'Administrator'
      case 'doctor': return 'Doctor'
      case 'pharmacy': return 'Pharmacy'
      case 'hospital': return 'Hospital'
      case 'supplier': return 'Supplier'
      case 'patient': return 'Patient'
      default: return 'User'
    }
  }

  return (
    <DashboardLayout
      title="Profile"
      description="Manage your personal information and account details"
      navigation={navigation}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
            <p className="text-muted-foreground">
              Manage your personal information and account details
            </p>
          </div>
          <Button 
            onClick={() => setIsEditing(!isEditing)}
            variant={isEditing ? "default" : "outline"}
          >
            {isEditing ? (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </>
            ) : (
              <>
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </>
            )}
          </Button>
        </div>

        {/* Profile Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Overview</CardTitle>
            <CardDescription>Your basic account information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-6">
              {/* Avatar Section */}
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user?.image || undefined} alt={user?.name || 'User'} />
                    <AvatarFallback>{userInitial}</AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button size="sm" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0">
                      <Camera className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <Badge variant={getRoleBadgeVariant(userRole)}>
                  {getRoleDisplayName(userRole)}
                </Badge>
              </div>

              {/* Profile Information */}
              <div className="flex-1 grid gap-4 md:grid-cols-2">
                <FormField label="First Name">
                  <Input 
                    id="firstName" 
                    defaultValue={firstName}
                    disabled={!isEditing}
                  />
                </FormField>
                <FormField label="Last Name">
                  <Input 
                    id="lastName" 
                    defaultValue={lastName}
                    disabled={!isEditing}
                  />
                </FormField>
                <FormField label="Email Address">
                  <Input 
                    id="email" 
                    type="email"
                    defaultValue={user?.email || "john.doe@example.com"}
                    disabled={!isEditing}
                  />
                </FormField>
                <FormField label="Phone Number">
                  <Input 
                    id="phone" 
                    defaultValue="+1 (555) 123-4567"
                    disabled={!isEditing}
                  />
                </FormField>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Contact Information
            </CardTitle>
            <CardDescription>Your contact details and address</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <FormField label="Street Address">
              <Input 
                id="address" 
                defaultValue="123 Main Street"
                disabled={!isEditing}
              />
            </FormField>
            <FormField label="City">
              <Input 
                id="city" 
                defaultValue="New York"
                disabled={!isEditing}
              />
            </FormField>
            <FormField label="State/Province">
              <Input 
                id="state" 
                defaultValue="NY"
                disabled={!isEditing}
              />
            </FormField>
            <FormField label="ZIP/Postal Code">
              <Input 
                id="zipCode" 
                defaultValue="10001"
                disabled={!isEditing}
              />
            </FormField>
          </CardContent>
        </Card>

        {/* Role-Specific Information */}
        {userRole === 'supplier' && (
          <Card>
            <CardHeader>
              <CardTitle>Supplier Information</CardTitle>
              <CardDescription>Business details and licensing information</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input 
                  id="companyName" 
                  defaultValue="MedSupply Corp"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="licenseNumber">License Number</Label>
                <Input 
                  id="licenseNumber" 
                  defaultValue="SUP-2024-001"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="taxId">Tax ID</Label>
                <Input 
                  id="taxId" 
                  defaultValue="12-3456789"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="businessType">Business Type</Label>
                <Input 
                  id="businessType" 
                  defaultValue="Medical Equipment Supplier"
                  disabled={!isEditing}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {userRole === 'pharmacy' && (
          <Card>
            <CardHeader>
              <CardTitle>Pharmacy Information</CardTitle>
              <CardDescription>Pharmacy details and licensing information</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="pharmacyName">Pharmacy Name</Label>
                <Input 
                  id="pharmacyName" 
                  defaultValue="City Pharmacy"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="pharmacyLicense">Pharmacy License</Label>
                <Input 
                  id="pharmacyLicense" 
                  defaultValue="PH-2024-001"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="deaNumber">DEA Number</Label>
                <Input 
                  id="deaNumber" 
                  defaultValue="AB1234567"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="operatingHours">Operating Hours</Label>
                <Input 
                  id="operatingHours" 
                  defaultValue="9:00 AM - 9:00 PM"
                  disabled={!isEditing}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {userRole === 'doctor' && (
          <Card>
            <CardHeader>
              <CardTitle>Medical Practice Information</CardTitle>
              <CardDescription>Professional credentials and practice details</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="medicalLicense">Medical License</Label>
                <Input 
                  id="medicalLicense" 
                  defaultValue="MD-2024-001"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="specialty">Medical Specialty</Label>
                <Input 
                  id="specialty" 
                  defaultValue="Internal Medicine"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="boardCertification">Board Certification</Label>
                <Input 
                  id="boardCertification" 
                  defaultValue="American Board of Internal Medicine"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="yearsExperience">Years of Experience</Label>
                <Input 
                  id="yearsExperience" 
                  defaultValue="15"
                  disabled={!isEditing}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {userRole === 'hospital' && (
          <Card>
            <CardHeader>
              <CardTitle>Hospital Information</CardTitle>
              <CardDescription>Hospital details and administrative information</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="hospitalName">Hospital Name</Label>
                <Input 
                  id="hospitalName" 
                  defaultValue="City General Hospital"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="hospitalLicense">Hospital License</Label>
                <Input 
                  id="hospitalLicense" 
                  defaultValue="HSP-2024-001"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="bedCapacity">Bed Capacity</Label>
                <Input 
                  id="bedCapacity" 
                  defaultValue="500"
                  disabled={!isEditing}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="accreditation">Accreditation</Label>
                <Input 
                  id="accreditation" 
                  defaultValue="Joint Commission Accredited"
                  disabled={!isEditing}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Account Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Account Security
            </CardTitle>
            <CardDescription>Security settings and account status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Extra security for your account</p>
                </div>
                <Badge variant="outline">Not Enabled</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Account Status</p>
                  <p className="text-sm text-muted-foreground">Current account verification status</p>
                </div>
                <Badge variant="default">Verified</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Last Login</p>
                  <p className="text-sm text-muted-foreground">Most recent account access</p>
                </div>
                <span className="text-sm text-muted-foreground">Today, 2:30 PM</span>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Account Created</p>
                  <p className="text-sm text-muted-foreground">Member since</p>
                </div>
                <span className="text-sm text-muted-foreground">Jan 15, 2024</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}