-- Synthetic Seed Data for Development
-- Execute in Supabase SQL Editor for testing

INSERT INTO public.registrations (
  player_name, date_of_birth, age, gender, guardian_name, phone, whatsapp, email, address, program, experience, preferred_location, preferred_time, medical_notes, source, message, status, admin_notes
) VALUES
(
  'Mateo Hernandez', '2014-05-12', 12, 'Male', 'Sofia Hernandez', '+1 555-019-2831', '+1 555-019-2831', 'praveendbcs@gmail.com', '428 Oakwood Ave, Cityville', 'Junior Development', 'Intermediate (2-3 years club play)', 'Central Training Ground', 'Weekday Evenings (4:30 PM)', 'Mild asthma, carries inhaler', 'Social Media', 'Mateo is eager to join the summer squad.', 'new', 'Flagged for initial phone screening.'
),
(
  'Lucas Sterling', '2011-09-24', 14, 'Male', 'Robert Sterling', '+1 555-014-8822', '+1 555-014-8822', 'praveendbcs@gmail.com', '109 Pine Crest Rd, Metroville', 'Advanced Development', 'Advanced (4+ years competitive league)', 'Westside Sports Complex', 'Weekday Evenings (5:30 PM)', NULL, 'Friend Recommendation', 'Lucas played state level U-13 last year.', 'trial_scheduled', 'Trial scheduled for Thursday 5:30 PM.'
),
(
  'Emma Watson', '2018-02-19', 8, 'Female', 'Claire Watson', '+1 555-018-4499', '+1 555-018-4499', 'praveendbcs@gmail.com', '77 Birchwood Lane, Suburbia', 'Foundation Program', 'Beginner (First time)', 'Central Training Ground', 'Weekend Mornings (9:00 AM)', 'Peanut allergy', 'Google Search', 'Looking for a supportive environment.', 'contacted', 'Sent academy brochure via email.'
),
(
  'Noah Al-Mansoor', '2009-11-03', 16, 'Male', 'Tariq Al-Mansoor', '+1 555-016-3311', '+1 555-016-3311', 'praveendbcs@gmail.com', '882 Sunset Blvd, Metroville', 'Elite Training Program', 'Elite / Academy level', 'Central Training Ground', 'High Intensity Evening (6:00 PM)', 'Recovered right ankle sprain', 'Academy Flyer', 'Seeking professional scout pathway.', 'registered', 'Assigned to U-17 Elite Squad.'
),
(
  'Zoe Vance', '2015-07-30', 11, 'Female', 'Hannah Vance', '+1 555-011-9944', '+1 555-011-9944', 'praveendbcs@gmail.com', '304 Maple Drive, Green Valley', 'Junior Development', 'Intermediate (2-3 years club play)', 'Westside Sports Complex', 'Weekday Evenings (4:30 PM)', NULL, 'Social Media', 'Interested in girls squad.', 'new', NULL
),
(
  'Oliver Bennett', '2017-03-14', 9, 'Male', 'Mark Bennett', '+1 555-013-7722', '+1 555-013-7722', 'mark.b@example.com', '512 Highland Terrace, Cityville', 'Foundation Program', 'Beginner (First time)', 'Central Training Ground', 'Mon/Wed/Fri (4:00 PM)', NULL, 'Friend Recommendation', 'Oliver loves watching Premier League.', 'trial_scheduled', 'Trial booked for next Monday.'
),
(
  'Aisha Patel', '2012-10-08', 13, 'Female', 'Sanjay Patel', '+1 555-017-6633', '+1 555-017-6633', 'sanjay.patel@example.com', '621 Valley View Way, Metroville', 'Junior Development', 'Intermediate (2-3 years club play)', 'Westside Sports Complex', 'Tue/Thu/Sat (4:30 PM)', NULL, 'Google Search', 'Aisha plays midfield.', 'contacted', 'Called guardian on July 31.'
),
(
  'Ethan Dubois', '2010-01-22', 16, 'Male', 'Isabelle Dubois', '+1 555-012-5588', '+1 555-012-5588', 'isabelle.d@example.com', '14 Riverside Court, Suburbia', 'Advanced Development', 'Advanced (4+ years competitive league)', 'Central Training Ground', 'Mon to Fri (5:30 PM)', 'Wears sports goggles', 'Academy Event', 'Ethan wants to play wing-back.', 'closed', 'Moved to another city.'
),
(
  'Leo Tanaka', '2016-08-11', 10, 'Male', 'Kenji Tanaka', '+1 555-015-1100', '+1 555-015-1100', 'kenji.t@example.com', '903 Summit Ave, Cityville', 'Foundation Program', 'Intermediate (2-3 years club play)', 'Central Training Ground', 'Mon/Wed/Fri (4:00 PM)', NULL, 'Social Media', 'Excited for summer camp!', 'new', NULL
),
(
  'Sophia Gomez', '2008-04-05', 18, 'Female', 'Elena Gomez', '+1 555-019-4411', '+1 555-019-4411', 'elena.g@example.com', '231 College Road, Metroville', 'Elite Training Program', 'Elite / Academy level', 'Central Training Ground', 'Pro Pathway Session', NULL, 'Coach Referral', 'Preparing for college showcase.', 'registered', 'Registered for fall competitive squad.'
);

INSERT INTO public.enquiries (
  name, phone, email, subject, message, status, admin_notes
) VALUES
(
  'Michael Chang', '+1 555-014-9988', 'm.chang@example.com', 'Summer Camp Schedule & Pricing', 'Hello, I would like to know the exact dates and fee structure for your upcoming July summer intensive camp.', 'new', NULL
),
(
  'Sarah Jenkins', '+1 555-018-7711', 'sarah.j@example.com', 'Private 1-on-1 Goalkeeper Coaching', 'Do you offer specialized private goalkeeping sessions on weekends for 12-year-olds?', 'in_progress', 'Forwarded query to Coach Elena Rostova.'
),
(
  'David O''Connor', '+1 555-012-3344', 'doconnor@example.com', 'Friendly Match Request U-14 Squad', 'We are a visiting academy from West District and would love to schedule a friendly match against your U-14 squad next month.', 'responded', 'Emailed match coordinator dates available.'
),
(
  'Rachel Foster', '+1 555-016-5522', 'r.foster@example.com', 'Girls Football Academy Options', 'Is there a dedicated girls team for age 10-12 or are the sessions co-ed?', 'responded', 'Shared girls program details via WhatsApp.'
),
(
  'Vikram Singh', '+1 555-011-8899', 'vikram.singh@example.com', 'Facility Rental Inquiry', 'Can external teams rent the synthetic floodlit pitch for 2 hours on Sunday evenings?', 'closed', 'Pitch fully booked.'
),
(
  'Amanda Taylor', '+1 555-015-4433', 'amanda.t@example.com', 'Financial Aid / Scholarship Options', 'Do you offer merit-based scholarships or payment installment plans for competitive players?', 'new', NULL
),
(
  'Brian K.', '+1 555-013-2211', 'brian.k@example.com', 'Transportation Service Availability', 'Do you provide shuttle bus services from central schools to the academy pitch?', 'in_progress', 'Checking bus route capacity.'
),
(
  'Jessica Williams', '+1 555-017-9900', 'jwilliams@example.com', 'Trial Session Preparation Instructions', 'My son is registered for a trial this Thursday. Should he bring astro turf shoes or molded cleats?', 'responded', 'Confirmed molded cleats are ideal.'
);
