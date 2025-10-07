'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, FileText, Calendar, Activity, Plus, Eye, Edit, Stethoscope, Home, User, Settings, TrendingUp, Clock } from 'lucide-react'

export default function DoctorDashboard() {
  const navigation = [
    { name: 'Dashboard', href: '/dashboard/doctor', icon: <Home className="h-4 w-4" />, current: true },
    { name: 'Profile', href: '/profile', icon: <User className="h-4 w-4" /> },
    { name: 'Settings', href: '/settings', icon: <Settings className="h-4 w-4" /> },
  ]

  return (
    <DashboardLayout
      title="Doctor Dashboard"
      description="Manage patients, prescriptions, and medical insights"
      navigation={navigation}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Doctor Dashboard</h1>
          <p className="text-muted-foreground">
            Manage patients, prescriptions, and medical records
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Patients Today</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">
                +3 from yesterday
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Appointments</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18</div>
              <p className="text-xs text-muted-foreground">
                6 remaining today
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Prescriptions</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45</div>
              <p className="text-xs text-muted-foreground">
                Issued this week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
              <Activity className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">3</div>
              <p className="text-xs text-muted-foreground">
                Requires attention
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Today's Appointments */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Appointments</CardTitle>
              <CardDescription>Scheduled patient visits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { time: '09:00 AM', patient: 'Emma Thompson', type: 'Consultation', status: 'Completed' },
                  { time: '10:30 AM', patient: 'Robert Chen', type: 'Follow-up', status: 'In Progress' },
                  { time: '11:15 AM', patient: 'Maria Garcia', type: 'Check-up', status: 'Waiting' },
                  { time: '02:00 PM', patient: 'David Wilson', type: 'Consultation', status: 'Scheduled' },
                ].map((appointment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{appointment.time}</p>
                      <p className="text-sm text-muted-foreground">{appointment.patient}</p>
                      <p className="text-xs text-muted-foreground">{appointment.type}</p>
                    </div>
                    <Badge variant={
                      appointment.status === 'Completed' ? 'default' : 
                      appointment.status === 'In Progress' ? 'secondary' : 
                      appointment.status === 'Waiting' ? 'outline' : 'outline'
                    }>
                      {appointment.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Prescriptions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Prescriptions</CardTitle>
              <CardDescription>Latest medications prescribed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { patient: 'Emma Thompson', medication: 'Amoxicillin 500mg', date: 'Today', status: 'Active' },
                  { patient: 'Robert Chen', medication: 'Lisinopril 10mg', date: 'Yesterday', status: 'Active' },
                  { patient: 'Maria Garcia', medication: 'Metformin 850mg', date: '2 days ago', status: 'Dispensed' },
                  { patient: 'John Smith', medication: 'Atorvastatin 20mg', date: '3 days ago', status: 'Dispensed' },
                ].map((prescription, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{prescription.patient}</p>
                      <p className="text-sm text-muted-foreground">{prescription.medication}</p>
                      <p className="text-xs text-muted-foreground">{prescription.date}</p>
                    </div>
                    <Badge variant={prescription.status === 'Active' ? 'default' : 'secondary'}>
                      {prescription.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patient Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Insights</CardTitle>
            <CardDescription>AI-powered medical insights and recommendations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="h-5 w-5 text-blue-600" />
                  <h3 className="font-medium">Drug Interactions</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  2 potential interactions detected in recent prescriptions
                </p>
                <Button variant="outline" size="sm">Review</Button>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <h3 className="font-medium">Treatment Efficacy</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  85% of patients showing positive response to current treatments
                </p>
                <Button variant="outline" size="sm">View Report</Button>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-5 w-5 text-orange-600" />
                  <h3 className="font-medium">Follow-up Reminders</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  12 patients due for follow-up appointments this week
                </p>
                <Button variant="outline" size="sm">Schedule</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common medical practice operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
              <Button className="h-20 flex-col gap-2">
                <Users className="h-6 w-6" />
                New Patient
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <FileText className="h-6 w-6" />
                Write Prescription
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Calendar className="h-6 w-6" />
                Schedule Appointment
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Activity className="h-6 w-6" />
                View Lab Results
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <TrendingUp className="h-6 w-6" />
                Patient Analytics
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Clock className="h-6 w-6" />
                Medical History
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}