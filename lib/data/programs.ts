import { Program } from '@/types/academy';

export const ACADEMY_PROGRAMS: Program[] = [
  {
    id: 'foundation',
    title: 'Foundation Pathway',
    ageGroup: 'U-6 to U-10',
    description: 'Built around loving the ball, basic motor skills, and joyful early football development through playful drills, movement games, and small-sided play.',
    focus: [
      'Ball love & basic motor skills',
      'Coordination, balance & footwork',
      'Fun technical games & movement literacy',
      'Positive teamwork & confidence building',
    ],
    schedule: '3 sessions / week (Mon, Wed, Fri - 4:30 PM to 6:30 PM)',
    badgeText: 'Grassroots',
    featured: false,
  },
  {
    id: 'junior-dev',
    title: 'Developmental Pathway',
    ageGroup: 'U-11 to U-14',
    description: 'Introduces tactical systems, positional awareness, and structured competitive play for players moving into serious development.',
    focus: [
      'Tactical awareness & positional understanding',
      'Passing, receiving & game intelligence',
      '1v1/2v2/3v3 small-sided play',
      'Physical conditioning & discipline',
    ],
    schedule: '4 sessions / week (Tue, Thu, Sat, Sun - 6:30 PM to 7:30 PM)',
    badgeText: 'Development',
    featured: true,
  },
  {
    id: 'advanced-dev',
    title: 'Advanced Competitive Pathway',
    ageGroup: 'U-15 to U-17',
    description: 'Prepares players for district, state, and youth league trials with stronger match exposure, decision-making, and all-weather training environments.',
    focus: [
      'Match model implementation & team systems',
      'Beach, hill & aqua conditioning environments',
      'Video analysis & tactical literacy',
      'Leadership, resilience & performance habits',
    ],
    schedule: '5 sessions / week (6:30 PM to 7:30 PM) + weekend club fixtures',
    badgeText: 'Competitive',
    featured: false,
  },
  {
    id: 'competitive-pathway',
    title: 'Competitive Pathway',
    ageGroup: 'Selective / 15–19 years',
    description: 'High-performance route for standout players seeking competitive trials, inter-institutional competition, and a clear transition into the wider Indian football ecosystem.',
    focus: [
      'Professional-style technical refinement',
      'Advanced recovery, nutrition & mental performance',
      'Scout exposure through showcase matches',
      'Pathway support for district/state/youth league trials',
    ],
    schedule: '6 sessions / week (6:30 PM to 7:30 PM) + tournament exposure',
    badgeText: 'Competitive',
    featured: true,
  },
];
