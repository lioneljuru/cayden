'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Package, ShoppingCart, DollarSign, AlertTriangle, Plus, Eye, Edit, Truck, Home, User, Settings, Clock, TrendingUp, Users } from 'lucide-react'

export default function SupplierDashboard() {
  const navigation = [
    { name: 'Dashboard', href: '/dashboard/supplier', icon: <Home className="h-4 w-4" />, current: true },
    { name: 'Profile', href: '/profile', icon: <User className="h-4 w-4" /> },
    { name: 'Settings', href: '/settings', icon: <Settings className="h-4 w-4" /> },
  ]

  return (
    <DashboardLayout
      title="Supplier Dashboard"
      description="Manage your products, orders, and inventory"
      navigation={navigation}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Supplier Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your inventory, orders, and business operations
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89</div>
              <p className="text-xs text-muted-foreground">
                +5 new today
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,231</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">23</div>
              <p className="text-xs text-muted-foreground">
                Requires attention
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest orders from healthcare providers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: 'ORD-001', customer: 'City General Hospital', amount: '$2,450', status: 'Processing' },
                  { id: 'ORD-002', customer: 'MedCare Pharmacy', amount: '$890', status: 'Shipped' },
                  { id: 'ORD-003', customer: 'Health Plus Clinic', amount: '$1,200', status: 'Delivered' },
                  { id: 'ORD-004', customer: 'Metro Hospital', amount: '$3,100', status: 'Processing' },
                ].map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{order.amount}</p>
                      <Badge variant={order.status === 'Delivered' ? 'default' : order.status === 'Shipped' ? 'secondary' : 'outline'}>
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Inventory Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Inventory Alerts</CardTitle>
              <CardDescription>Items requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Paracetamol 500mg', stock: 45, threshold: 100, type: 'Low Stock' },
                  { name: 'Insulin Pens', stock: 12, threshold: 50, type: 'Critical' },
                  { name: 'Surgical Masks', stock: 89, threshold: 200, type: 'Low Stock' },
                  { name: 'Blood Pressure Monitor', stock: 5, threshold: 25, type: 'Critical' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Stock: {item.stock} units</p>
                    </div>
                    <Badge variant={item.type === 'Critical' ? 'destructive' : 'secondary'}>
                      {item.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              <Button className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Package className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Add Product</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">View Analytics</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Users className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Manage Customers</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Order History</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <AlertTriangle className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Stock Alerts</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 text-xs sm:text-sm">
                <DollarSign className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="text-center leading-tight">Financial Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}