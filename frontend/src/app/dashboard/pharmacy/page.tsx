'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { FormField } from '@/components/ui/form-field'
import { useFormik } from 'formik'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Pill, FileText, Users, AlertTriangle, Plus, Eye, Edit, Package, Home, User, Settings, Clock, TrendingUp } from 'lucide-react'

interface PharmacyFormValues {
  name: string
  license: string
  address: string
  phone: string
  email: string
}

export default function PharmacyDashboard() {
  const navigation = [
    { name: 'Dashboard', href: '/dashboard/pharmacy', icon: <Home className="h-4 w-4" />, current: true },
    { name: 'Profile', href: '/profile', icon: <User className="h-4 w-4" /> },
    { name: 'Settings', href: '/settings', icon: <Settings className="h-4 w-4" /> },
  ]

  const formik = useFormik<PharmacyFormValues>({
    initialValues: {
      name: '',
      license: '',
      address: '',
      phone: '',
      email: ''
    },
    validate: (values) => {
      const errors: Partial<PharmacyFormValues> = {}
      if (!values.name) {
        errors.name = 'Pharmacy name is required'
      }
      if (!values.license) {
        errors.license = 'License number is required'
      }
      if (!values.address) {
        errors.address = 'Address is required'
      }
      if (!values.phone) {
        errors.phone = 'Phone number is required'
      }
      if (!values.email) {
        errors.email = 'Email is required'
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
        errors.email = 'Invalid email address'
      }
      return errors
    },
    onSubmit: (values) => {
      console.log(values)
    }
  })

  const { values, touched, errors, handleChange, handleBlur, handleSubmit } = formik

  return (
    <DashboardLayout
      title="Pharmacy Dashboard"
      description="Manage prescriptions, inventory, and patient services"
      navigation={navigation}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pharmacy Dashboard</h1>
          <p className="text-muted-foreground">
            Manage prescriptions, inventory, and patient services
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Prescriptions Today</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">127</div>
              <p className="text-xs text-muted-foreground">
                +8% from yesterday
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <p className="text-xs text-muted-foreground">
                Awaiting fulfillment
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Patients Served</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89</div>
              <p className="text-xs text-muted-foreground">
                Today's count
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">12</div>
              <p className="text-xs text-muted-foreground">
                Requires restocking
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Prescriptions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Prescriptions</CardTitle>
              <CardDescription>Latest prescription orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: 'RX-001', patient: 'John Smith', medication: 'Amoxicillin 500mg', status: 'Ready' },
                  { id: 'RX-002', patient: 'Sarah Johnson', medication: 'Lisinopril 10mg', status: 'Processing' },
                  { id: 'RX-003', patient: 'Mike Davis', medication: 'Metformin 850mg', status: 'Dispensed' },
                  { id: 'RX-004', patient: 'Lisa Wilson', medication: 'Atorvastatin 20mg', status: 'Ready' },
                ].map((prescription) => (
                  <div key={prescription.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{prescription.id}</p>
                      <p className="text-sm text-muted-foreground">{prescription.patient}</p>
                      <p className="text-xs text-muted-foreground">{prescription.medication}</p>
                    </div>
                    <Badge variant={prescription.status === 'Ready' ? 'default' : prescription.status === 'Dispensed' ? 'secondary' : 'outline'}>
                      {prescription.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Inventory Status */}
          <Card>
            <CardHeader>
              <CardTitle>Inventory Status</CardTitle>
              <CardDescription>Current stock levels and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Paracetamol 500mg', stock: 245, status: 'In Stock' },
                  { name: 'Ibuprofen 400mg', stock: 89, status: 'Low Stock' },
                  { name: 'Insulin Glargine', stock: 15, status: 'Critical' },
                  { name: 'Omeprazole 20mg', stock: 156, status: 'In Stock' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.stock} units available</p>
                    </div>
                    <Badge variant={item.status === 'Critical' ? 'destructive' : item.status === 'Low Stock' ? 'secondary' : 'default'}>
                      {item.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patient Services */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Services</CardTitle>
            <CardDescription>Additional services and consultations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="p-4 border rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">15</div>
                <p className="text-sm text-muted-foreground">Vaccinations Today</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">8</div>
                <p className="text-sm text-muted-foreground">Health Consultations</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-600">12</div>
                <p className="text-sm text-muted-foreground">Blood Pressure Checks</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <div className="text-2xl font-bold text-orange-600">5</div>
                <p className="text-sm text-muted-foreground">Medication Reviews</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common pharmacy operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              <Button className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <FileText className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">New Prescription</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Pill className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Dispense Medication</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Users className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Patient Lookup</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Inventory Report</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <AlertTriangle className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Stock Alerts</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Order History</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pharmacy Information Form */}
        <Card>
          <CardHeader>
            <CardTitle>Pharmacy Information</CardTitle>
            <CardDescription>Update pharmacy details</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField 
                label="Pharmacy Name" 
                error={touched.name && errors.name ? errors.name : undefined}
              >
                <Input
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter pharmacy name"
                />
              </FormField>

              <FormField 
                label="License Number"
                error={touched.license && errors.license ? errors.license : undefined}
              >
                <Input
                  id="license"
                  name="license"
                  value={values.license}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter license number"
                />
              </FormField>

              <FormField 
                label="Address"
                error={touched.address && errors.address ? errors.address : undefined}
              >
                <Input
                  id="address"
                  name="address"
                  value={values.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter address"
                />
              </FormField>

              <FormField 
                label="Phone Number"
                error={touched.phone && errors.phone ? errors.phone : undefined}
              >
                <Input
                  id="phone"
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter phone number"
                />
              </FormField>

              <FormField 
                label="Email"
                error={touched.email && errors.email ? errors.email : undefined}
              >
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter email address"
                />
              </FormField>

              <Button type="submit" className="w-full">
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}