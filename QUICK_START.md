# ⚡ Quick Reference Guide

## 🚀 Start in 5 Minutes

### Step 1: Setup
```bash
npm install
```

### Step 2: Database
```bash
psql -U postgres
CREATE DATABASE techit_eazy_impact;
\q
```

### Step 3: Environment
Edit `.env.local`:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/techit_eazy_impact"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="use-openssl-rand-base64-32"
```

### Step 4: Migrate
```bash
npm run prisma:push
```

### Step 5: Run
```bash
npm run dev
```

Visit: `http://localhost:3000`

---

## 📍 Key Routes

### User Routes
| Route | Purpose |
|-------|---------|
| `/` | Landing page |
| `/auth/signup` | Create account |
| `/auth/signin` | Login |

### Protected Routes
| Route | Purpose |
|-------|---------|
| `/dashboard` | Main dashboard |
| `/dashboard/programs` | Programs list |
| `/dashboard/activities` | Activities list |
| `/dashboard/reports` | Reports |

### Public Routes
| Route | Purpose |
|-------|---------|
| `/impact/[slug]` | Public impact page |

---

## 🔌 API Quick Ref

### Programs
```bash
GET /api/programs               # List all
POST /api/programs              # Create new
GET /api/programs/[id]          # Get one
PATCH /api/programs/[id]        # Update
DELETE /api/programs/[id]       # Delete
```

### Activities
```bash
GET /api/activities             # List all
POST /api/activities            # Create new
GET /api/activities/[id]        # Get one
PATCH /api/activities/[id]      # Update
DELETE /api/activities/[id]     # Delete
```

### Metrics
```bash
GET /api/metrics                # List all
POST /api/metrics               # Create new
PATCH /api/metrics/[id]         # Update
DELETE /api/metrics/[id]        # Delete
```

### Dashboard
```bash
GET /api/dashboard/overview     # Get stats
```

### Reports
```bash
GET /api/reports/generate       # List all
POST /api/reports/generate      # Generate new
```

### Public
```bash
GET /api/public/impact/[slug]   # Get impact data
```

---

## 📂 File Locations

### Core Pages
- `app/page.tsx` - Landing
- `app/dashboard/page.tsx` - Dashboard
- `app/auth/signin/page.tsx` - Sign in
- `app/auth/signup/page.tsx` - Sign up

### Components
- `components/ui/` - Buttons, Cards, Forms
- `components/layouts/` - DashboardLayout
- `components/dashboard/` - Dashboard components

### Backend
- `app/api/` - All API endpoints
- `lib/` - Auth, DB, Utils

### Styling
- `app/globals.css` - Global styles
- `tailwind.config.js` - Tailwind config

### Database
- `prisma/schema.prisma` - Database schema

---

## 🛠️ Common Commands

```bash
# Development
npm run dev                  # Start server
npm run build               # Build for prod
npm start                   # Run prod server

# Database
npm run prisma:generate    # Generate client
npm run prisma:migrate     # Run migrations
npm run prisma:push        # Push schema
npm run prisma:studio      # Open GUI

# Other
npm run lint               # Run linter
```

---

## 🧪 Test Workflow

1. **Sign up**: `/auth/signup`
   - Email: `test@example.com`
   - Password: `Test123456`
   - Org: `Test Org`

2. **Create program**: `/dashboard/programs` → New
   - Name: `Health Initiative`
   - Description: Any text

3. **Add activity**: `/dashboard/activities` → New
   - Title: `Vaccination Drive`
   - Date: Today
   - Beneficiaries: `100`
   - Funds: `500`

4. **Generate report**: `/dashboard/reports` → Generate

5. **View public page**: `/impact/test-org`

---

## 🔑 Environment Variables

```env
# Required
DATABASE_URL=              # PostgreSQL connection string
NEXTAUTH_URL=             # App URL (http://localhost:3000)
NEXTAUTH_SECRET=          # Random 32+ char string

# Optional (for future OAuth)
GITHUB_ID=
GITHUB_SECRET=
GOOGLE_ID=
GOOGLE_SECRET=
```

---

## 📊 Database Quick Ref

### Models
- **User**: Email, password, firstName, lastName
- **Organization**: Name, slug, description
- **Program**: Name, description, status, dates
- **Activity**: Title, date, location, status
- **Metric**: Beneficiaries, funds, outcomes
- **Report**: Title, content, type

### Relationships
```
Organization (1) ──→ (∞) User
Organization (1) ──→ (∞) Program ──→ (∞) Activity ──→ (∞) Metric
Organization (1) ──→ (∞) Report
```

---

## 🎨 UI Components

### Button
```tsx
<Button variant="primary" size="md" isLoading={false}>
  Click me
</Button>
```

### Card
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

### Input
```tsx
<Input 
  label="Name" 
  error="Error text" 
  helperText="Help text"
/>
```

### Form Inputs
```tsx
<Textarea label="Description" rows={5} />
<Select label="Choose" options={[...]} />
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| DB connection error | Check DATABASE_URL in .env.local |
| Port 3000 in use | `npm run dev -- -p 3001` |
| NextAuth error | Generate NEXTAUTH_SECRET with openssl |
| Prisma error | Run `npm run prisma:push` again |
| Dependencies missing | Run `npm install` |

---

## 📚 Key Documentation

1. **README.md** - Overview
2. **SETUP_GUIDE.md** - Complete setup
3. **PROJECT_SUMMARY.md** - What's included
4. **This file** - Quick reference

---

## 🚀 Deployment Checklist

- [ ] Update DATABASE_URL (production DB)
- [ ] Generate secure NEXTAUTH_SECRET
- [ ] Update NEXTAUTH_URL to production domain
- [ ] Set NODE_ENV=production
- [ ] Run database migrations
- [ ] Build: `npm run build`
- [ ] Start: `npm start`

---

## 💡 Pro Tips

1. **Use Prisma Studio**
   ```bash
   npm run prisma:studio
   # Opens http://localhost:5555
   ```

2. **Test API with cURL**
   ```bash
   curl http://localhost:3000/api/programs
   ```

3. **Check logs**
   - Development console shows real-time logs
   - Check browser DevTools Network tab

4. **Hot reload**
   - Edit code and save = instant reload
   - No manual restart needed

---

## 📞 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs/)
- [NextAuth Docs](https://next-auth.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Need help?** Check SETUP_GUIDE.md for detailed troubleshooting.

**Ready to code?** Start with `npm run dev` and explore `/dashboard`!
