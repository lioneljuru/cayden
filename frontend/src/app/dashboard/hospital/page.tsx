'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, Bed, AlertTriangle, Activity, UserPlus, Calendar, FileText, Settings as SettingsIcon, Home, User, Settings, Building, TrendingUp } from 'lucide-react'

export default function HospitalDashboard() {
  const navigation = [
    { name: 'Dashboard', href: '/dashboard/hospital', icon: <Home className="h-4 w-4" />, current: true },
    { name: 'Profile', href: '/profile', icon: <User className="h-4 w-4" /> },
    { name: 'Settings', href: '/settings', icon: <Settings className="h-4 w-4" /> },
  ]

  return (
    <DashboardLayout
      title="Hospital Dashboard"
      description="Monitor hospital operations and patient care"
      navigation={navigation}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Hospital Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor hospital operations, patient flow, and resource management
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Patients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">342</div>
              <p className="text-xs text-muted-foreground">
                +12 admissions today
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Bed Occupancy</CardTitle>
              <Bed className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">
                423/486 beds occupied
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Emergency Cases</CardTitle>
              <Activity className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">18</div>
              <p className="text-xs text-muted-foreground">
                Active in ER
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">5</div>
              <p className="text-xs text-muted-foreground">
                Requires immediate attention
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Department Status */}
        <Card>
          <CardHeader>
            <CardTitle>Department Status</CardTitle>
            <CardDescription>Current status across hospital departments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'Emergency', patients: 18, capacity: 25, status: 'High', color: 'red' },
                { name: 'ICU', patients: 24, capacity: 30, status: 'High', color: 'red' },
                { name: 'Surgery', patients: 12, capacity: 16, status: 'Moderate', color: 'yellow' },
                { name: 'Cardiology', patients: 45, capacity: 60, status: 'Normal', color: 'green' },
                { name: 'Pediatrics', patients: 28, capacity: 40, status: 'Normal', color: 'green' },
                { name: 'Maternity', patients: 15, capacity: 25, status: 'Low', color: 'blue' },
              ].map((dept, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{dept.name}</h3>
                    <Badge variant={
                      dept.color === 'red' ? 'destructive' : 
                      dept.color === 'yellow' ? 'secondary' : 
                      dept.color === 'green' ? 'default' : 'outline'
                    }>
                      {dept.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {dept.patients}/{dept.capacity} patients
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full ${
                        dept.color === 'red' ? 'bg-red-600' : 
                        dept.color === 'yellow' ? 'bg-yellow-600' : 
                        dept.color === 'green' ? 'bg-green-600' : 'bg-blue-600'
                      }`}
                      style={{ width: `${(dept.patients / dept.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Admissions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Admissions</CardTitle>
              <CardDescription>Latest patient admissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { patient: 'John Doe', age: 45, department: 'Cardiology', time: '2 hours ago', severity: 'Moderate' },
                  { patient: 'Jane Smith', age: 32, department: 'Emergency', time: '3 hours ago', severity: 'High' },
                  { patient: 'Robert Johnson', age: 67, department: 'ICU', time: '4 hours ago', severity: 'Critical' },
                  { patient: 'Mary Wilson', age: 28, department: 'Maternity', time: '5 hours ago', severity: 'Low' },
                ].map((admission, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{admission.patient}</p>
                      <p className="text-sm text-muted-foreground">Age {admission.age} - {admission.department}</p>
                      <p className="text-xs text-muted-foreground">{admission.time}</p>
                    </div>
                    <Badge variant={
                      admission.severity === 'Critical' ? 'destructive' : 
                      admission.severity === 'High' ? 'secondary' : 
                      admission.severity === 'Moderate' ? 'outline' : 'default'
                    }>
                      {admission.severity}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Resource Management */}
          <Card>
            <CardHeader>
              <CardTitle>Resource Management</CardTitle>
              <CardDescription>Current resource utilization and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { resource: 'Ventilators', available: 8, total: 25, status: 'Low' },
                  { resource: 'Blood Bank (O-)', available: 45, total: 100, status: 'Moderate' },
                  { resource: 'Surgical Suites', available: 4, total: 16, status: 'Available' },
                  { resource: 'MRI Machines', available: 1, total: 3, status: 'Limited' },
                ].map((resource, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{resource.resource}</p>
                      <p className="text-sm text-muted-foreground">{resource.available}/{resource.total} available</p>
                    </div>
                    <Badge variant={
                      resource.status === 'Low' ? 'destructive' : 
                      resource.status === 'Limited' ? 'secondary' : 
                      resource.status === 'Moderate' ? 'outline' : 'default'
                    }>
                      {resource.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Staff Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Staff Overview</CardTitle>
            <CardDescription>Current staffing levels across departments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="p-4 border rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">45</div>
                <p className="text-sm text-muted-foreground">Doctors on Duty</p>
                <p className="text-xs text-green-600">Fully Staffed</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">128</div>
                <p className="text-sm text-muted-foreground">Nurses on Duty</p>
                <p className="text-xs text-yellow-600">Adequate</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-600">23</div>
                <p className="text-sm text-muted-foreground">Support Staff</p>
                <p className="text-xs text-green-600">Available</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <div className="text-2xl font-bold text-orange-600">12</div>
                <p className="text-sm text-muted-foreground">Specialists</p>
                <p className="text-xs text-red-600">Limited</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common hospital management operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
              <Button className="h-20 flex-col gap-2">
                <Users className="h-6 w-6" />
                Patient Admission
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Bed className="h-6 w-6" />
                Bed Management
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Building className="h-6 w-6" />
                Department Status
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Activity className="h-6 w-6" />
                Emergency Response
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <TrendingUp className="h-6 w-6" />
                Analytics Report
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <AlertTriangle className="h-6 w-6" />
                Critical Alerts
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}