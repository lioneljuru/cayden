"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    title: "For Patients",
    description: "Find medicines, track prescriptions, and connect with healthcare providers",
    icon: "👤",
    color: "bg-blue-100 text-blue-800",
    items: [
      "Medicine search and availability",
      "Prescription tracking",
      "Healthcare provider directory",
      "AI-powered health insights"
    ]
  },
  {
    title: "For Doctors",
    description: "Manage patients, prescriptions, and access medical insights",
    icon: "👨‍⚕️",
    color: "bg-green-100 text-green-800",
    items: [
      "Patient management system",
      "Digital prescription writing",
      "Medicine interaction checker",
      "Treatment recommendations"
    ]
  },
  {
    title: "For Pharmacies",
    description: "Inventory management, prescription fulfillment, and customer service",
    icon: "🏥",
    color: "bg-purple-100 text-purple-800",
    items: [
      "Real-time inventory tracking",
      "Prescription management",
      "Customer relationship tools",
      "Supply chain optimization"
    ]
  },
  {
    title: "For Hospitals",
    description: "Comprehensive healthcare management and patient care coordination",
    icon: "🏨",
    color: "bg-red-100 text-red-800",
    items: [
      "Patient admission system",
      "Medicine inventory control",
      "Staff management tools",
      "Emergency response coordination"
    ]
  },
  {
    title: "For Suppliers",
    description: "Supply chain management and distribution optimization",
    icon: "🚛",
    color: "bg-orange-100 text-orange-800",
    items: [
      "Order management system",
      "Inventory distribution",
      "Quality assurance tracking",
      "Demand forecasting"
    ]
  },
  {
    title: "For Administrators",
    description: "Platform oversight, analytics, and system management",
    icon: "⚙️",
    color: "bg-gray-100 text-gray-800",
    items: [
      "User management dashboard",
      "System analytics and reports",
      "Compliance monitoring",
      "Platform configuration"
    ]
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Tailored Solutions for Every Healthcare Role
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Our platform provides specialized tools and features designed for each type of healthcare stakeholder
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{feature.icon}</div>
                  <div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <Badge variant="secondary" className={feature.color}>
                      {feature.title.split(' ')[1]}
                    </Badge>
                  </div>
                </div>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  {feature.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <svg className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-sm text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}