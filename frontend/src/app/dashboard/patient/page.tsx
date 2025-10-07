'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Pill, Activity, FileText, Plus, Eye, Heart, Home, User, Settings, Clock } from 'lucide-react'

export default function PatientDashboard() {
  const navigation = [
    { name: 'Dashboard', href: '/dashboard/patient', icon: <Home className="h-4 w-4" />, current: true },
    { name: 'Profile', href: '/profile', icon: <User className="h-4 w-4" /> },
    { name: 'Settings', href: '/settings', icon: <Settings className="h-4 w-4" /> },
  ]

  return (
    <DashboardLayout
      title="Patient Dashboard"
      description="Track your health, medications, and appointments"
      navigation={navigation}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Patient Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your health records, appointments, and medications
          </p>
        </div>

        {/* Health Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Next Appointment</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Dec 15</div>
              <p className="text-xs text-muted-foreground">
                Dr. Smith - 2:30 PM
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Medications</CardTitle>
              <Pill className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground">
                2 due today
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Health Score</CardTitle>
              <Heart className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">85%</div>
              <p className="text-xs text-muted-foreground">
                Good health status
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lab Results</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">
                New results available
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Current Medications */}
          <Card>
            <CardHeader>
              <CardTitle>Current Medications</CardTitle>
              <CardDescription>Your active prescriptions and schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Lisinopril 10mg', schedule: 'Once daily', nextDose: '8:00 AM', status: 'Due Soon' },
                  { name: 'Metformin 850mg', schedule: 'Twice daily', nextDose: '12:00 PM', status: 'On Time' },
                  { name: 'Atorvastatin 20mg', schedule: 'Once daily', nextDose: '9:00 PM', status: 'Scheduled' },
                  { name: 'Vitamin D3', schedule: 'Once daily', nextDose: 'Tomorrow', status: 'Scheduled' },
                ].map((medication, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{medication.name}</p>
                      <p className="text-sm text-muted-foreground">{medication.schedule}</p>
                      <p className="text-xs text-muted-foreground">Next: {medication.nextDose}</p>
                    </div>
                    <Badge variant={medication.status === 'Due Soon' ? 'destructive' : 'outline'}>
                      {medication.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Appointments */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>Your scheduled medical visits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: 'Dec 15, 2024', time: '2:30 PM', doctor: 'Dr. Sarah Smith', type: 'Cardiology', location: 'City Medical Center' },
                  { date: 'Dec 22, 2024', time: '10:00 AM', doctor: 'Dr. Mike Johnson', type: 'General Check-up', location: 'Health Plus Clinic' },
                  { date: 'Jan 5, 2025', time: '3:15 PM', doctor: 'Dr. Lisa Chen', type: 'Endocrinology', location: 'Metro Hospital' },
                ].map((appointment, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">{appointment.date}</p>
                      <Badge variant="outline">{appointment.time}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{appointment.doctor} - {appointment.type}</p>
                    <p className="text-xs text-muted-foreground">{appointment.location}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Health Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Health Metrics</CardTitle>
            <CardDescription>Your recent vital signs and health indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="p-4 border rounded-lg text-center">
                <Activity className="h-8 w-8 mx-auto mb-2 text-red-600" />
                <div className="text-2xl font-bold">120/80</div>
                <p className="text-sm text-muted-foreground">Blood Pressure</p>
                <p className="text-xs text-green-600">Normal</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <Heart className="h-8 w-8 mx-auto mb-2 text-pink-600" />
                <div className="text-2xl font-bold">72</div>
                <p className="text-sm text-muted-foreground">Heart Rate (bpm)</p>
                <p className="text-xs text-green-600">Normal</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <div className="h-8 w-8 mx-auto mb-2 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  BMI
                </div>
                <div className="text-2xl font-bold">24.5</div>
                <p className="text-sm text-muted-foreground">Body Mass Index</p>
                <p className="text-xs text-green-600">Healthy</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <div className="h-8 w-8 mx-auto mb-2 bg-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  A1C
                </div>
                <div className="text-2xl font-bold">6.2%</div>
                <p className="text-sm text-muted-foreground">Hemoglobin A1C</p>
                <p className="text-xs text-yellow-600">Monitor</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common patient portal functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              <Button className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Calendar className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Book Appointment</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <FileText className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">View Lab Results</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Pill className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Medication Refill</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Heart className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Health Records</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Activity className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Track Symptoms</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Visit History</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}