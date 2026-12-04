-- Helper script to seed test data for a parent
-- Replace 'YOUR_PARENT_CLERK_USER_ID' with your logged-in parent's Clerk User ID.

-- 1. Insert a sample student
INSERT INTO public.students (id, parent_clerk_user_id, full_name, date_of_birth, program)
VALUES (
  'a4fa694c-88eb-4b2a-8d19-48206d2039ee',
  'YOUR_PARENT_CLERK_USER_ID',             -- Paste your Parent Clerk User ID here
  'Leo Junior',
  '2015-06-15',
  'Foundation Program'
) ON CONFLICT DO NOTHING;

-- 2. Insert a sample invoice
INSERT INTO public.invoices (id, student_id, billing_month, amount, due_date, status)
VALUES (
  'b58f844a-10eb-4b2a-8d19-48206d2039ff',
  'a4fa694c-88eb-4b2a-8d19-48206d2039ee',
  '2026-08-01',
  3500.00,
  '2026-08-25',
  'due'
) ON CONFLICT DO NOTHING;

-- 3. Insert sample attendance records
INSERT INTO public.attendance_records (student_id, attendance_date, status)
VALUES 
  ('a4fa694c-88eb-4b2a-8d19-48206d2039ee', '2026-08-10', 'present'),
  ('a4fa694c-88eb-4b2a-8d19-48206d2039ee', '2026-08-12', 'present'),
  ('a4fa694c-88eb-4b2a-8d19-48206d2039ee', '2026-08-14', 'absent')
ON CONFLICT (student_id, attendance_date) DO NOTHING;

-- 4. Insert a sample achievement
INSERT INTO public.achievements (student_id, title, description, achieved_on)
VALUES (
  'a4fa694c-88eb-4b2a-8d19-48206d2039ee',
  'Top Scorer of the Week',
  'Scored 4 goals in the local friendly match and demonstrated excellent team spirit.',
  '2026-08-15'
) ON CONFLICT DO NOTHING;
