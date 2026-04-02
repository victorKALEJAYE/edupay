# EduPay — Multi-School Fee Management Platform

A production-ready frontend for managing school fees across multiple schools. Built with Next.js 14 (App Router), React, TypeScript, and Tailwind CSS.

## Features

### Multi-School Architecture
- Schools register with a unique **School ID** (e.g. `SCH-NG-0001`)
- Parents/students select their school, then verify enrollment via Student ID + Date of Birth
- Each school manages its own students, invoices, and payment plans

### Parent / Student Portal
- School selection with search + direct School ID lookup
- 3-step account creation with student ID verification
- Dashboard: fee overview, eligibility status, payment progress
- Payments: make full or partial payments (card, bank transfer, USSD)
- Invoices: view, filter, and download fee invoices
- History: full transaction history with search
- Receipts: print receipts, track installment progress

### School Admin Console
- Upload student roster via CSV (StudentID, Name, Class, DOB)
- Create and send invoices with multiple fee line items
- Configure payment plans with installment schedules and exam eligibility thresholds
- Track all student payments with filters by class and status
- Print and issue receipts
- Live installment tracker showing remaining balance per student

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Fonts | Syne (display) + DM Sans (body) |
| State | React Context API |
| Data | Local mock data (API-ready structure) |

## Project Structure

```
edupay-platform/
├── app/
│   ├── (auth)/               # Login & registration (no sidebar)
│   │   ├── login/
│   │   └── register/
│   ├── (parent)/             # Parent/student portal
│   │   ├── dashboard/
│   │   ├── payments/
│   │   ├── invoices/
│   │   ├── history/
│   │   └── receipts/
│   └── (admin)/              # School admin console
│       └── admin/
│           ├── dashboard/
│           ├── students/
│           ├── invoices/
│           ├── payment-plans/
│           └── receipts/
├── components/
│   ├── ui/                   # Base UI components
│   ├── shared/               # Shared across portals
│   ├── parent/               # Parent portal layout
│   └── admin/                # Admin console layout
├── lib/
│   ├── data.ts               # Mock data + helpers
│   ├── auth.tsx              # Auth context
│   └── utils.ts              # Utility functions
└── types/
    └── index.ts              # All TypeScript types
```

## Getting Started

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/edupay-platform.git
cd edupay-platform

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Demo Credentials

### Parent Portal
- Visit `/login`
- School ID: `SCH-NG-0001` (Greenfield Academy)
- Student ID: `SCH/2024/001` · Password: `parent123`

### Admin Console
- Visit `/admin/login`
- Email: `admin@school.ng` · Password: `admin123`

### Register New Account
- Visit `/register`
- Select a school, enter Student ID `SCH/2024/001` and DOB `2011-03-14` to verify

## Connecting to a Backend

All data is structured to mirror real API responses. To connect a backend:

1. Replace functions in `lib/data.ts` with API calls
2. Update `lib/auth.tsx` to use real JWT authentication
3. Add `.env.local` with your API base URL:

```env
NEXT_PUBLIC_API_URL=https://your-api.com
```

## Class Support

| Level | Classes |
|---|---|
| Primary | Primary 1, 2, 3, 4, 5, 6 |
| Secondary | JSS1, JSS2, JSS3, SS1, SS2, SS3 |

## License

MIT
