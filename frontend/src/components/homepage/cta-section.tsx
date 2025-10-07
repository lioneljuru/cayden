"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Transform Your Healthcare Operations?
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/90 max-w-2xl mx-auto">
              Join thousands of healthcare professionals who are already using our AI-powered platform 
              to streamline operations, improve patient care, and optimize their workflows.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/register">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 w-full sm:w-auto">
                  Start Free Trial
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 px-8 py-3 w-full sm:w-auto">
                  Sign In
                </Button>
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-2xl font-bold text-white">✨</div>
                <div className="mt-2 text-sm text-white/90">Free 30-day trial</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">🚀</div>
                <div className="mt-2 text-sm text-white/90">Quick setup in minutes</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">💬</div>
                <div className="mt-2 text-sm text-white/90">24/7 expert support</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}