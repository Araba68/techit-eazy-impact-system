# TechIT Eazy Impact System

A production-ready, multi-tenant SaaS platform designed for grassroots organizations (NGOs, CBOs, social enterprises) to track, manage, and report their social impact.

## 🎯 Overview

**TechIT Eazy Impact System** enables organizations to:

- ✅ **Track Impact Data**: Programs, activities, and metrics
- ✅ **Store Structured Data**: Private, secure data layer
- ✅ **Generate Reports**: Automated impact summaries
- ✅ **Public Impact Pages**: Share aggregated data with stakeholders
- ✅ **Multi-Tenant Support**: Complete data isolation per organization

---

## 🏗️ Architecture

### Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Language**: TypeScript

### Multi-Tenant Design

- Each organization has isolated data
- Users belong to organizations
- Organization slug-based public URLs

---

## 🎨 Core Features

### 1. Authentication & Multi-Tenancy
- Secure registration and login
- Organization creation on signup
- User-organization mapping
- Admin role management

### 2. Program Management
- Create and manage programs
- Track status (active, completed, paused)
- Set start/end dates
- Link multiple activities

### 3. Activity Tracking
- Log activities with dates and locations
- Link to programs
- Track status and completion
- Capture impact metrics

### 4. Impact Metrics
- **Beneficiaries Count**: Number of people reached
- **Funds Used**: Budget allocation
- **Outcomes**: Qualitative impact descriptions
- **Geographic Data**: Region and location tracking

### 5. Dashboard
- Real-time statistics
- Program & activity overview
- Recent activity feed
- Quick action buttons

### 6. Report Generation
- Template-based summaries
- Automatic aggregation
- Download capability
- Historical tracking

### 7. Public Impact Pages
- Organization-specific public page
- URL: `/impact/[organization-slug]`
- Aggregated data only (no sensitive information)
- Beautiful, responsive design
- Geographic distribution visualization

---

## 📂 Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # Backend API routes
│   ├── dashboard/         # Protected pages
│   ├── impact/            # Public impact pages
│   ├── auth/              # Auth pages
│   └── page.tsx           # Landing page
│
├── components/            # Reusable components
│   ├── ui/               # UI components
│   ├── layouts/          # Layout components
│   └── dashboard/        # Dashboard components
│
├── lib/                  # Utilities & config
│   ├── db.ts            # Prisma client
│   ├── auth.ts          # NextAuth config
│   └── utils.ts         # Helpers
│
├── prisma/
│   └── schema.prisma    # Database schema
│
└── public/              # Static files
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 12+
- npm 9+

### Installation

```bash
# 1. Navigate to project
cd d:\techit-eazy-impact-system

# 2. Install dependencies
npm install

# 3. Create PostgreSQL database
psql -U postgres
CREATE DATABASE techit_eazy_impact;
\q

# 4. Configure environment
# Edit .env.local with your database URL and NextAuth secret

# 5. Setup database
npm run prisma:push

# 6. Start development server
npm run dev
```

Visit `http://localhost:3000`

---

## 📚 Complete Setup Guide

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed installation and configuration instructions.

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/signin` - Login (NextAuth)

### Programs
- `GET /api/programs` - List programs
- `POST /api/programs` - Create program
- `GET /api/programs/[id]` - Get program
- `PATCH /api/programs/[id]` - Update program
- `DELETE /api/programs/[id]` - Delete program

### Activities
- `GET /api/activities` - List activities
- `POST /api/activities` - Create activity
- `GET /api/activities/[id]` - Get activity
- `PATCH /api/activities/[id]` - Update activity
- `DELETE /api/activities/[id]` - Delete activity

### Metrics
- `GET /api/metrics` - List metrics
- `POST /api/metrics` - Create metric
- `PATCH /api/metrics/[id]` - Update metric
- `DELETE /api/metrics/[id]` - Delete metric

### Dashboard
- `GET /api/dashboard/overview` - Dashboard stats

### Reports
- `GET /api/reports/generate` - List reports
- `POST /api/reports/generate` - Generate report

### Public
- `GET /api/public/impact/[slug]` - Public impact data (no auth)

---

## 📱 User Flows

### Organization Admin
1. Sign up with organization name
2. Create programs
3. Log activities with metrics
4. View dashboard analytics
5. Generate reports
6. Share public impact page

### Public Visitors
1. Visit `/impact/[organization-slug]`
2. See aggregated impact metrics
3. View geographic distribution
4. See recent highlights
5. No authentication required

---

## 🧪 Test the System

```bash
# 1. Sign up
# Visit http://localhost:3000/auth/signup
# Create test account: john@example.com / Test Org

# 2. Create program
# Dashboard → Programs → New Program

# 3. Add activity
# Dashboard → Activities → New Activity

# 4. Generate report
# Dashboard → Reports → Generate Report

# 5. View public impact page
# Visit http://localhost:3000/impact/test-org
```

---

## 🔐 Security Features

- ✅ Password hashing with bcryptjs
- ✅ NextAuth session management
- ✅ Multi-tenant data isolation
- ✅ Environment variable protection
- ✅ Input validation with Zod
- ✅ CORS-ready architecture
- ✅ SQL injection prevention (Prisma)

---

## 🎯 Roadmap

### Phase 1 (MVP) ✅
- [x] Multi-tenant auth
- [x] Program management
- [x] Activity tracking
- [x] Metrics collection
- [x] Dashboard
- [x] Report generation
- [x] Public impact pages

### Phase 2 (v1.0)
- [ ] File uploads (images/PDFs)
- [ ] Email notifications
- [ ] Advanced filtering & search
- [ ] Data export (Excel, PDF)
- [ ] User role management
- [ ] Activity comments

### Phase 3 (v1.5)
- [ ] AI-powered report generation
- [ ] SDG tagging
- [ ] Donor relationship management
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] API for 3rd party integrations

---

## 🛠️ Development Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint

# Database
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate  # Run migrations
npm run prisma:push     # Push schema to DB
npm run prisma:studio   # Open Prisma Studio
```

---

## 📊 Database Schema

```sql
-- Organizations and Users
User → Organization (many-to-one)

-- Impact Hierarchy
Organization → Programs (one-to-many)
Program → Activities (one-to-many)
Activity → Metrics (one-to-many)

-- Reports
Organization → Reports (one-to-many)
```

---

## 🤝 Contributing

Contributions welcome! Please:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📄 License

MIT License - see LICENSE file

---

## 📞 Support

For documentation and setup help, see:
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Complete setup instructions
- [Prisma Docs](https://www.prisma.io/docs/) - Database docs
- [Next.js Docs](https://nextjs.org/docs) - Framework docs

---

## 🙌 Acknowledgments

Built with modern web technologies to empower social impact organizations.

---

**Ready to transform impact reporting? Let's go! 🚀**

---

## 📈 Key Metrics

- **Multi-Tenant Support**: ✅
- **Data Isolation**: ✅
- **Secure Auth**: ✅
- **Real-time Dashboard**: ✅
- **Public Impact Pages**: ✅
- **Report Generation**: ✅
- **Mobile Responsive**: ✅
- **Production Ready**: ✅

---

Made with ❤️ for social impact organizations worldwide.
