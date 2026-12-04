-- Run this script in the Supabase SQL Editor before enabling the live portals.
-- Portal data is accessed only by server-side code using SUPABASE_SERVICE_ROLE_KEY.
-- RLS is intentionally enabled and no browser/Data API access is granted.

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  parent_clerk_user_id text not null,
  full_name text not null,
  date_of_birth date not null,
  program text not null,
  created_at timestamptz not null default now()
);

create index if not exists students_parent_clerk_user_id_idx
  on public.students (parent_clerk_user_id);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  billing_month date not null,
  amount numeric(10, 2) not null check (amount >= 0),
  due_date date not null,
  status text not null check (status in ('paid', 'due', 'overdue')),
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  unique (student_id, billing_month)
);

create index if not exists invoices_student_billing_month_idx
  on public.invoices (student_id, billing_month desc);
create index if not exists invoices_overdue_idx
  on public.invoices (due_date) where status = 'overdue';

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices(id) on delete cascade,
  amount numeric(10, 2) not null check (amount > 0),
  payment_method text not null check (payment_method in ('cash', 'upi', 'bank_transfer', 'card', 'other')),
  reference_number text,
  received_on date not null default current_date,
  recorded_by_clerk_user_id text not null,
  created_at timestamptz not null default now()
);

create index if not exists payments_invoice_received_on_idx
  on public.payments (invoice_id, received_on desc);

create table if not exists public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  attendance_date date not null,
  status text not null check (status in ('present', 'absent', 'late', 'excused')),
  created_at timestamptz not null default now(),
  unique (student_id, attendance_date)
);

create index if not exists attendance_records_student_date_idx
  on public.attendance_records (student_id, attendance_date desc);
create index if not exists attendance_records_date_status_idx
  on public.attendance_records (attendance_date, status);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null,
  description text,
  achieved_on date not null,
  created_at timestamptz not null default now()
);

create index if not exists achievements_student_date_idx
  on public.achievements (student_id, achieved_on desc);

alter table public.students enable row level security;
alter table public.invoices enable row level security;
alter table public.payments enable row level security;
alter table public.attendance_records enable row level security;
alter table public.achievements enable row level security;

-- Admin Management Table
create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  email text unique not null check (email = lower(email)),
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- Seed default administrators
insert into public.admins (email)
values 
  ('admin@marinafootballclub.com'),
  ('praveendbcs@gmail.com'),
  ('praveeendbcs@gmail.com')
on conflict (email) do nothing;

