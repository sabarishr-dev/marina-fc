# Marina Football Club (Marina FC)

Marina FC is a Next.js web application built for a football academy. It features a public-facing website, lead-capture forms, turf-rental workflows, and secure, authenticated portals for parents and academy staff.

---

## 🏗️ System Architecture

The following diagram illustrates how users interact with the app, authentication layers, external APIs, and the database:

```mermaid
flowchart TD
  Visitor[Website Visitor] --> Public[Public Web Pages]
  Public --> Registration[Player Registration Form]
  Public --> Enquiry[Contact / Turf Rental Request]
  Registration --> Zoho[Zoho CRM Lead System]
  Enquiry --> Zoho
  
  Parent[Parent User] --> Clerk[Clerk Authentication]
  Staff[Staff Member] --> Clerk
  
  Clerk --> RoleResolution{Is Email Registered in admins Table?}
  RoleResolution -->|Yes| AdminPortal[Staff/Admin Portal]
  RoleResolution -->|No| ParentPortal[Parent Portal]
  
  ParentPortal --> Supabase[Supabase PostgreSQL]
  AdminPortal --> Supabase
```

### Key Integrations
- **Clerk Authentication**: Authenticates users and retrieves primary emails to resolve roles.
- **Zoho CRM**: Acts as a lead-capture system for public registration, general contact, and turf rental requests.
- **Supabase (PostgreSQL)**: Serves as the database storing student details, invoices, attendance, achievements, and authorized administrator emails.

---

## 🗄️ Database Schema & Models

The database resides in Supabase. Access is restricted using Row Level Security (RLS) and is queried server-side using the `SUPABASE_SERVICE_ROLE_KEY`.

### 1. `students`
Stores player records. Linked to parent accounts using Clerk User IDs.
- `id` (UUID, Primary Key): Unique identifier.
- `parent_clerk_user_id` (Text): The Clerk ID of the linked parent.
- `full_name` (Text): Player's name.
- `date_of_birth` (Date): Player's birthday.
- `program` (Text): The coaching program they are enrolled in.
- *Index*: `students_parent_clerk_user_id_idx` (fast lookup by parent).

### 2. `invoices`
Tracks monthly coaching fees.
- `id` (UUID, Primary Key)
- `student_id` (UUID): Foreign Key referencing `students(id)`.
- `billing_month` (Date): Represents the billing month.
- `amount` (Numeric): Cost of the training.
- `due_date` (Date): Deadline for payment.
- `status` (Text): Must be `'paid'`, `'due'`, or `'overdue'`.
- `paid_at` (Timestamptz): Timestamp when full payment was confirmed.
- *Unique Constraint*: `(student_id, billing_month)` ensures one invoice per student per month.

### 3. `payments`
Logs transaction histories against invoices.
- `id` (UUID, Primary Key)
- `invoice_id` (UUID): Foreign Key referencing `invoices(id)`.
- `amount` (Numeric): Amount paid.
- `payment_method` (Text): Must be `'cash'`, `'upi'`, `'bank_transfer'`, `'card'`, or `'other'`.
- `reference_number` (Text): Transaction hash or receipt ID.
- `received_on` (Date): Date of payment.
- `recorded_by_clerk_user_id` (Text): Clerk user ID of the staff member who recorded it.

### 4. `attendance_records`
Logs student participation.
- `id` (UUID, Primary Key)
- `student_id` (UUID): Foreign Key referencing `students(id)`.
- `attendance_date` (Date): The date of the session.
- `status` (Text): Must be `'present'`, `'absent'`, `'late'`, or `'excused'`.
- *Unique Constraint*: `(student_id, attendance_date)` ensures only one status per student per day.

### 5. `achievements`
Tracks player accomplishments, milestones, and awards.
- `id` (UUID, Primary Key)
- `student_id` (UUID): Foreign key to `students(id)`.
- `title` (Text): E.g., *"Top Scorer of the Week"*.
- `description` (Text): Brief detail.
- `achieved_on` (Date)

### 6. `admins`
Maintains authorized staff emails.
- `id` (UUID, Primary Key)
- `email` (Text, Unique): Normalized lowercase email.

---

## 🔒 Authentication & Authorization

Authentication is powered by Clerk. Authorization is resolved dynamically in [roles.ts](file:///Users/praveenkumar/Desktop/scratch/football-academy/lib/auth/roles.ts):

1. **Default Admins**: The application has hardcoded fallback developers:
   - `admin@marinafootballclub.com`
   - `praveendbcs@gmail.com`
   - `praveeendbcs@gmail.com`
2. **Database Admins**: If a user's primary email exists in the `admins` table, they are classified as an administrator.
3. **Role Filtering**:
   - `requireAdmin()` directs authorized users to the Staff Portal (`/admin`). Non-admins are redirected back to the login page with an `access=denied` flag.
   - `requireParent()` checks that the logged-in user is **not** an admin, then grants access to the Parent Portal (`/parent`). If they are an admin, they are redirected to `/admin`.

---

## 📬 API & Integration Flows

### Zoho CRM Integration
Public forms submit data to Next.js API routes which proxy to the Zoho CRM Leads API.
- **Access Token Management** ([crm.ts](file:///Users/praveenkumar/Desktop/scratch/football-academy/lib/zoho/crm.ts)):
  - Retains a temporary tokens cache in memory (`tokenCache`).
  - Automatically fetches a new access token using a refresh token when the cache is within 60 seconds of expiration.
- **General Enquiry Flow** (`/api/enquiries`):
  - Validates and sanitizes payload.
  - Sends a lead to Zoho with `Description` containing the enquiry details.
- **Registration Flow** (`/api/registrations`):
  - Validates full registration inputs (player name, DOB, guardian information, program).
  - Pushes lead details to Zoho CRM with custom structural key-values in the description block.

---

## 📁 Project Directory Structure

```text
football-academy/
├── app/                      # Next.js App Router Pages & APIs
│   ├── (public)/             # Public pages (about, coaches, gallery, contact, programs)
│   ├── admin/                # Staff Portal Pages (students, attendance, achievements, fees)
│   ├── api/                  # API endpoints (portal database actions, Zoho CRM submissions)
│   ├── parent/               # Parent Portal pages (login, sign-up, dashboard)
│   ├── globals.css           # Styling configuration (utilizing Tailwind CSS v4)
│   └── layout.tsx            # Global layout wrapper
├── components/               # Reusable React UI components
│   ├── admin/                # Staff portal input panels (e.g. StaffEntryForm)
│   ├── forms/                # Contact, Registration, and Turf Rental forms
│   ├── parent/               # Parent portal displays (e.g. ParentAchievements)
│   └── ui/                   # Global shared UI elements
├── lib/                      # Core backend logic & clients
│   ├── auth/                 # Clerk role verification helpers
│   ├── crm/                  # CRM API fetch utilities
│   ├── portal/               # Supabase data retrieval & overview selectors
│   ├── supabase/             # Client generators
│   └── validation/           # Form schema & data sanitization rules
├── supabase/                 # Database migrations and seed files
└── proxy.ts                  # Clerk middleware configuration
```

---

## 🛠️ Local Development & Setup

### Prerequisites
- Node.js (v18+)
- Supabase project
- Zoho CRM developer credentials
- Clerk developer account

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment Variables
Create a `.env` file in the root directory:
```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Supabase (Server-side Access Only)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Zoho CRM API Keys
ZOHO_CLIENT_ID=your-client-id
ZOHO_CLIENT_SECRET=your-client-secret
ZOHO_REFRESH_TOKEN=your-refresh-token
ZOHO_ACCESS_TOKEN=your-access-token
ZOHO_ACCOUNTS_URL=https://accounts.zoho.com
ZOHO_API_DOMAIN=https://www.zohoapis.com
```

### Step 3: Run Database Migrations
1. Open the **SQL Editor** in your Supabase Dashboard.
2. Copy and execute the contents of [supabase/parent_portal_schema.sql](file:///Users/praveenkumar/Desktop/scratch/football-academy/supabase/parent_portal_schema.sql).
3. (Optional) Run [supabase/seed_parent_portal_test.sql](file:///Users/praveenkumar/Desktop/scratch/football-academy/supabase/seed_parent_portal_test.sql) to add test data.

### Step 4: Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🏆 Key Features

### 📣 Social Share Caption Generator
Both parent and staff portals contain a **Copy Share Caption** tool. When an achievement is created:
1. The app automatically creates a pre-formatted, emoji-rich share caption.
2. Parents can copy this text with one click, optimized with hashtags for Instagram, Facebook, and WhatsApp.

### 💳 Dynamic Invoicing & Payments
- Staff can generate invoices for training programs.
- Recording a payment automatically recalculates the invoice status:
  - If paid amount matches or exceeds the invoice cost, the status changes to `'paid'`.
  - If unpaid past the due date, status updates to `'overdue'`.
