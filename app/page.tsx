'use client';

import React from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, BarChart3, Users, Zap } from 'lucide-react';

export default function HomePage() {
  const { data: session, status } = useSession();

  if (status === 'authenticated') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to TechIT Eazy!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            You're all set. Let's get started with your impact reporting.
          </p>
          <Link href="/dashboard">
            <Button className="inline-flex items-center text-lg px-8 py-4">
              Go to Dashboard
              <ArrowRight className="ml-2" size={24} />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-slate-900">TechIT</h1>
        <div className="space-x-4">
          <Link href="/auth/signin">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/auth/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20 text-center bg-gradient-to-b from-primary-50 to-white">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Track Impact, Tell Your Story
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          TechIT Eazy Impact System helps grassroots organizations measure and
          showcase their social impact with ease.
        </p>
        <Link href="/auth/signup">
          <Button className="inline-flex items-center text-lg px-8 py-4">
            Start Free Today
            <ArrowRight className="ml-2" size={24} />
          </Button>
        </Link>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          Why Choose TechIT?
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-lg border border-gray-200">
            <BarChart3 className="text-primary-600 mb-4" size={40} />
            <h4 className="text-xl font-semibold text-gray-900 mb-3">
              Easy Reporting
            </h4>
            <p className="text-gray-600">
              Create comprehensive impact reports in minutes with our intuitive
              dashboard.
            </p>
          </div>

          <div className="p-8 rounded-lg border border-gray-200">
            <Users className="text-primary-600 mb-4" size={40} />
            <h4 className="text-xl font-semibold text-gray-900 mb-3">
              Multi-Organization
            </h4>
            <p className="text-gray-600">
              Each organization gets its own private workspace with complete data
              isolation.
            </p>
          </div>

          <div className="p-8 rounded-lg border border-gray-200">
            <Zap className="text-primary-600 mb-4" size={40} />
            <h4 className="text-xl font-semibold text-gray-900 mb-3">
              Public Impact Pages
            </h4>
            <p className="text-gray-600">
              Share aggregated impact data publicly to inspire donors and
              stakeholders.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-slate-900 text-white text-center">
        <h3 className="text-3xl font-bold mb-6">
          Start Measuring Your Impact Today
        </h3>
        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
          Join grassroots organizations transforming how they report impact.
        </p>
        <Link href="/auth/signup">
          <Button className="bg-white text-slate-900 hover:bg-gray-100">
            Create Free Account
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-gray-200 text-center text-gray-600">
        <p>&copy; 2024 TechIT Eazy Impact System. All rights reserved.</p>
      </footer>
    </div>
  );
}
