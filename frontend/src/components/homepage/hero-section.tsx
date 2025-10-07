"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            🚀 AI-Powered Healthcare Platform
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Revolutionizing{" "}
            <span className="text-blue-600">Healthcare</span>{" "}
            with AI
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Connect patients, doctors, pharmacies, and suppliers in one intelligent platform. 
            Streamline medicine management, inventory tracking, and healthcare delivery with 
            cutting-edge AI technology.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="/auth/register">
              <Button size="lg" className="px-8 py-3">
                Get Started
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" className="px-8 py-3">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            <Card className="flex flex-col items-start">
              <CardContent className="p-6">
                <div className="rounded-lg bg-blue-600 p-2 text-white">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 14.5M9.75 3.104L8.25 3.104m1.5 0L10.5 3m-1.25.104L9 3.104" />
                  </svg>
                </div>
                <dt className="mt-4 font-semibold text-gray-900">AI-Powered Insights</dt>
                <dd className="mt-2 leading-7 text-gray-600">
                  Leverage advanced AI to optimize inventory, predict demand, and provide intelligent recommendations for better healthcare outcomes.
                </dd>
              </CardContent>
            </Card>

            <Card className="flex flex-col items-start">
              <CardContent className="p-6">
                <div className="rounded-lg bg-green-600 p-2 text-white">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-2.836A3 3 0 008.25 4.5H15.75a3 3 0 01.75 2.014A3.001 3.001 0 0019.5 9.35m-16.5 0h16.5" />
                  </svg>
                </div>
                <dt className="mt-4 font-semibold text-gray-900">Unified Platform</dt>
                <dd className="mt-2 leading-7 text-gray-600">
                  Connect all healthcare stakeholders - patients, doctors, pharmacies, hospitals, and suppliers - in one seamless ecosystem.
                </dd>
              </CardContent>
            </Card>

            <Card className="flex flex-col items-start">
              <CardContent className="p-6">
                <div className="rounded-lg bg-purple-600 p-2 text-white">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.623 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                </div>
                <dt className="mt-4 font-semibold text-gray-900">Secure & Compliant</dt>
                <dd className="mt-2 leading-7 text-gray-600">
                  Built with healthcare compliance in mind, ensuring data security and privacy while maintaining seamless user experience.
                </dd>
              </CardContent>
            </Card>
          </dl>
        </div>
      </div>
    </section>
  )
}