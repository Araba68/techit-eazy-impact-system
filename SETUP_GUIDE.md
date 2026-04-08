# 🚀 TechIT Eazy Impact System - Setup Guide

Welcome to **TechIT Eazy Impact System** - a production-ready, multi-tenant SaaS platform for grassroots organizations to track and report their social impact.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Database Setup](#database-setup)
4. [Environment Configuration](#environment-configuration)
5. [Running the Application](#running-the-application)
6. [Project Structure](#project-structure)
7. [Key Features](#key-features)
8. [API Endpoints](#api-endpoints)
9. [Troubleshooting](#troubleshooting)

---

## ✅ Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v18.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v9.0 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)
- **Supabase Account** - [Create free account](https://supabase.com/)

To verify Node.js and npm installations:

```bash
node --version
npm --version
```

---

## 📥 Installation

### 1. Clone the Repository

```bash
cd d:\techit-eazy-impact-system
```

### 2. Install Dependencies

```bash
npm install
```

This installs all required packages including:
- Next.js 14
- React 18
- Prisma ORM
- NextAuth for authentication
- Tailwind CSS for styling
- Recharts for data visualization

---

## 🗄️ Database Setup (Supabase)

### 1. Create Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Click **"New project"**
3. Fill in the project details:
   - **Name**: `techit-eazy-impact`
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Select region closest to you
   - **Pricing Plan**: Start with Free tier
4. Click **"Create new project"** and wait for provisioning (~2 minutes)

### 2. Get Your Connection String

1. In Supabase dashboard, go to **Settings** → **Database**
2. Copy the **Connection string** (under "URI")
3. It will look like: `postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres`

### 3. Configure Environment Variables

1. Create `.env.local` file in project root:

```env
DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres"
```

2. Replace `[PASSWORD]`, `[HOST]`, and `[PORT]` with your Supabase credentials from Step 2

### 4. Generate Prisma Client & Run Migrations

```bash
npm run prisma:generate
npm run prisma:push
```

This will:
- Generate the Prisma client
- Create all tables and schema in your Supabase database

### 5. Verify Database Setup

You can view the database in Prisma Studio:

```bash
npm run prisma:studio
```

This opens a web interface at `http://localhost:5555` where you can view and manage data.

---

## ⚙️ Environment Configuration

### 1. Update `.env.local`

Open `.env.local` in your editor and configure:

```env
# Database (Supabase)
DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-very-long-secret-key-with-at-least-32-characters-here"

# Application
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="TechIT Eazy Impact System"

# Optional: OAuth Providers (for future implementation)
# GITHUB_ID=""
# GITHUB_SECRET=""
# GOOGLE_ID=""
# GOOGLE_SECRET=""
```

⚠️ **Important**: Generate a secure secret for `NEXTAUTH_SECRET`:

```bash
# On Linux/Mac
openssl rand -base64 32

# On Windows
npm run generate-secret
```

---

## 🎯 Running the Application

### Development Server

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

---

## 📂 Project Structure

```
techit-eazy-impact-system/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── auth/                # Authentication endpoints
│   │   ├── programs/            # Program CRUD
│   │   ├── activities/          # Activity CRUD
│   │   ├── metrics/             # Metrics/KPIs
│   │   ├── dashboard/           # Dashboard aggregation
│   │   ├── reports/             # Report generation
│   │   └── public/              # Public impact page
│   ├── dashboard/               # Protected dashboard pages
│   │   ├── page.tsx             # Dashboard home
│   │   ├── programs/            # Programs listing & management
│   │   ├── activities/          # Activities listing & management
│   │   └── reports/             # Reports page
│   ├── impact/                  # Public impact pages
│   ├── auth/                    # Authentication pages
│   │   ├── signin/
│   │   └── signup/
│   ├── globals.css              # Global styles
│   └── layout.tsx               # Root layout
│
├── components/                   # Reusable React components
│   ├── ui/                      # UI components (Button, Card, Forms)
│   ├── layouts/                 # Layout components
│   └── dashboard/               # Dashboard-specific components
│
├── lib/                         # Utility functions & configuration
│   ├── db.ts                   # Prisma client instance
│   ├── auth.ts                 # NextAuth configuration
│   └── utils.ts                # Helper functions
│
├── prisma/
│   └── schema.prisma           # Database schema
│
├── public/                      # Static files
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── next.config.js              # Next.js configuration
└── .env.local                  # Environment variables
```

---

## 🎨 Key Features

### 1. **Multi-Tenant Architecture**
- Each organization gets isolated data
- Users belong to organizations
- Complete data separation

### 2. **Authentication**
- Secure registration and login
- NextAuth for session management
- Email-based authentication

### 3. **Program Management**
- Create and manage programs
- Track program status (active, completed, paused)
- Link activities to programs

### 4. **Activity Tracking**
- Log activities with dates and locations
- Capture impact metrics
- Track activity status

### 5. **Metrics & KPIs**
- Track beneficiaries reached
- Monitor funds utilized
- Record outcomes
- Geographic tracking

### 6. **Dashboard Analytics**
- Real-time statistics
- Program & activity overview
- Recent activity feed
- Quick action buttons

### 7. **Report Generation**
- Auto-generate impact summaries
- Download as text files
- Historical report storage

### 8. **Public Impact Pages**
- Organization-specific public page
- Aggregated data only (no sensitive info)
- Beautiful, responsive design
- URL: `/impact/[organization-slug]`

---

## 🔌 API Endpoints

### Authentication

```
POST   /api/auth/register       # User signup
POST   /api/auth/signin         # User login (via NextAuth)
```

### Programs

```
GET    /api/programs            # List all programs
POST   /api/programs            # Create program
GET    /api/programs/[id]       # Get program details
PATCH  /api/programs/[id]       # Update program
DELETE /api/programs/[id]       # Delete program
```

### Activities

```
GET    /api/activities          # List all activities
POST   /api/activities          # Create activity
GET    /api/activities/[id]     # Get activity details
PATCH  /api/activities/[id]     # Update activity
DELETE /api/activities/[id]     # Delete activity
```

### Metrics

```
GET    /api/metrics             # List all metrics
POST   /api/metrics             # Create metric
PATCH  /api/metrics/[id]        # Update metric
DELETE /api/metrics/[id]        # Delete metric
```

### Dashboard

```
GET    /api/dashboard/overview  # Dashboard statistics
```

### Reports

```
GET    /api/reports/generate    # List all reports
POST   /api/reports/generate    # Generate new report
```

### Public

```
GET    /api/public/impact/[slug]  # Public impact data (no auth required)
```

---

## 📱 Pages & Routes

### Protected Routes (Requires Authentication)

```
/dashboard                      # Main dashboard
/dashboard/programs             # Programs listing
/dashboard/programs/new          # Create new program
/dashboard/programs/[id]        # Program details
/dashboard/activities           # Activities listing
/dashboard/activities/new        # Create new activity
/dashboard/activities/[id]      # Activity details
/dashboard/reports              # Reports page
```

### Public Routes

```
/                              # Landing page
/auth/signin                   # Sign in page
/auth/signup                   # Sign up page
/impact/[organizationSlug]     # Public impact page
```

---

## 🧪 Testing the System

### 1. Create a Test Account

1. Go to `http://localhost:3000/auth/signup`
2. Fill in credentials:
   - First Name: `John`
   - Last Name: `Doe`
   - Email: `john@example.com`
   - Password: `SecurePassword123`
   - Organization: `Test Organization`
3. Click "Create Account"

### 2. Sign In

1. Go to `http://localhost:3000/auth/signin`
2. Use your test credentials
3. You'll be redirected to the dashboard

### 3. Create a Program

1. Navigate to "Programs" in sidebar
2. Click "New Program"
3. Fill in program details
4. Submit

### 4. Create an Activity

1. Navigate to "Activities"
2. Click "New Activity"
3. Select a program
4. Fill in activity details and impacts
5. Submit

### 5. Generate a Report

1. Go to "Reports"
2. Click "Generate Report"
3. View and download the report

### 6. View Public Impact Page

1. Get your organization slug from signup (lowercase, hyphenated)
2. Visit: `http://localhost:3000/impact/[your-slug]`
3. See aggregated impact data

---

## 🚀 Deployment

### Vercel (Recommended for Next.js)

1. Push code to GitHub
2. Import repository on Vercel
3. Add environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_URL`
   - `NEXTAUTH_SECRET`
4. Deploy

### Traditional Server

1. Build: `npm run build`
2. Start: `npm start`
3. Use PM2 or systemd for process management
4. Set up reverse proxy (nginx)

---

## 🔐 Security Considerations

1. **Environment Variables**: Never commit `.env.local`
2. **Database**: Use strong passwords and restrict access
3. **NextAuth Secret**: Generate long, random secret
4. **HTTPS**: Always use HTTPS in production
5. **CORS**: Configure if needed
6. **Rate Limiting**: Implement in production
7. **Input Validation**: Already implemented with Zod

---

## 📊 Database Schema Overview

### Tables

- **User**: Account information, linked to Organization
- **Organization**: Company/NGO details, slugified for public pages
- **Program**: Initiative container, linked to Organization
- **Activity**: Specific actions, linked to Program
- **Metric**: Impact KPIs, linked to Activity
- **Report**: Generated reports, linked to Organization

### Relationships

```
Organization (1) ──> (Many) User
Organization (1) ──> (Many) Program
Program (1) ──> (Many) Activity
Activity (1) ──> (Many) Metric
Organization (1) ──> (Many) Report
```

---

## 🐛 Troubleshooting

### Issue: "Password authentication failed for user 'postgres'"

**Solution**: Update `DATABASE_URL` in `.env.local` with correct PostgreSQL password

### Issue: "Error: Cannot find module 'next-auth'"

**Solution**: Run `npm install`

### Issue: "Prisma error: P1003 - Database does not exist"

**Solution**:
```bash
psql -U postgres
CREATE DATABASE techit_eazy_impact;
\q
npm run prisma:push
```

### Issue: Port 3000 already in use

**Solution**:
```bash
npm run dev -- -p 3001
```

Or on Windows:
```bash
netstat -ano | findstr :3000  # Find PID
taskkill /PID [PID] /F         # Kill process
```

### Issue: "NextAuth secret is missing"

**Solution**: Generate and add `NEXTAUTH_SECRET` to `.env.local`:
```bash
openssl rand -base64 32
```

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [NextAuth Documentation](https://next-auth.js.org/)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 🎯 Next Steps

### For MVP Enhancement:
1. Add file upload (AWS S3 or local storage)
2. Integrate email notifications
3. Add user role management
4. Implement activity filtering
5. Add data export (PDF, Excel)

### For Production:
1. Set up CI/CD pipeline
2. Implement caching (Redis)
3. Add monitoring and logging
4. Set up backup strategy
5. Implement rate limiting
6. Add two-factor authentication

---

## 💬 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review logs: `npm run dev`
3. Consult documentation links
4. Create an issue in your repository

---

**Happy tracking! 🎉**

Built with ❤️ using Next.js, React, Prisma, and PostgreSQL
