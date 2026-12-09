export type CalendarCategory =
  | 'seed'
  | 'sprout'
  | 'sapling'
  | 'bloom'
  | 'whole-school'
  | 'ptc'
  | 'mentor-pd'
  | 'slc'
  | 'holiday'
  | 'student-led'

export interface CalendarLegendItem {
  id: CalendarCategory
  label: string
  shortLabel?: string
}

export interface CalendarDayEvent {
  day: number
  title: string
  subtitle?: string
  category: CalendarCategory
}

export interface CalendarMonthData {
  id: string
  month: string
  shortMonth: string
  year: number
  daysInMonth: number
  /** 0 = Monday ... 6 = Sunday */
  startDayIndex: number
  theme: string
  quote: string
  bannerNote?: string
  events: CalendarDayEvent[]
}

export interface SchoolHolidayItem {
  date: string
  day: string
  holiday: string
  note?: string
  highlight?: 'warm' | 'cool'
}

export const CALENDAR_WEEKDAYS = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
] as const

export const CALENDAR_LEGEND: CalendarLegendItem[] = [
  { id: 'seed', label: 'Seed' },
  { id: 'sprout', label: 'Sprout' },
  { id: 'sapling', label: 'Sapling' },
  { id: 'bloom', label: 'Bloom' },
  { id: 'whole-school', label: 'Whole School Event' },
  { id: 'ptc', label: 'PTC', shortLabel: 'Parent Teacher Conference' },
  { id: 'mentor-pd', label: 'Mentor PD', shortLabel: 'Teacher Professional Development' },
  { id: 'slc', label: 'SLC', shortLabel: 'Student-Led Conference' },
  { id: 'holiday', label: 'Holiday' },
  { id: 'student-led', label: 'Student Led Event' },
]

function expandRange(
  startDay: number,
  endDay: number,
  title: string,
  category: CalendarCategory,
  subtitle?: string
): CalendarDayEvent[] {
  return Array.from({ length: endDay - startDay + 1 }, (_, i) => ({
    day: startDay + i,
    title,
    subtitle,
    category,
  }))
}

export const ACADEMIC_CALENDAR_MONTHS: CalendarMonthData[] = [
  {
    id: '2026-07',
    month: 'July',
    shortMonth: 'Jul',
    year: 2026,
    daysInMonth: 31,
    startDayIndex: 2,
    theme: 'Communication and Expression',
    quote: 'Every voice matters, every expression tells a story.',
    events: [
      { day: 6, title: 'Parent Orientation', category: 'whole-school' },
      { day: 10, title: 'Sounds and Action Day', subtitle: 'Seed', category: 'seed' },
      { day: 11, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 16, title: 'Storytelling', subtitle: 'Sprout', category: 'sprout' },
      { day: 22, title: 'Show and Tell', subtitle: 'Sapling', category: 'sapling' },
      { day: 23, title: 'Perspective Circle', subtitle: 'Bloom', category: 'bloom' },
      { day: 24, title: 'Clay and Sensory Play', subtitle: 'Seed', category: 'seed' },
      { day: 25, title: 'Parent Circle & Musical Night', subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 30, title: 'Expression Showcase', subtitle: 'Bloom', category: 'bloom' },
    ],
  },
  {
    id: '2026-08',
    month: 'August',
    shortMonth: 'Aug',
    year: 2026,
    daysInMonth: 31,
    startDayIndex: 5,
    theme: 'Identity, Culture, and Freedom',
    quote: 'Rooted in our identity, enriched by our culture, inspired by freedom.',
    events: [
      { day: 3, title: 'Field Trip', subtitle: 'Sapling & Bloom', category: 'sapling' },
      { day: 7, title: 'My Family Day', subtitle: 'Seed', category: 'seed' },
      { day: 8, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 10, title: 'Bonalu', subtitle: 'State Holiday', category: 'holiday' },
      { day: 12, title: 'Traditional Dress Day', subtitle: 'Sprout', category: 'sprout' },
      { day: 14, title: 'Cultural Extravaganza', subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 15, title: 'Independence Day', subtitle: 'Holiday', category: 'holiday' },
      { day: 18, title: 'India Map Project', subtitle: 'Sapling', category: 'sapling' },
      { day: 21, title: 'Freedom Dialogue', subtitle: 'Bloom', category: 'bloom' },
      { day: 22, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 24, title: 'Medical Checkup', subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 25, title: 'Medical Checkup', subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 26, title: 'Milad un-Nabi', subtitle: 'Holiday', category: 'holiday' },
      { day: 28, title: 'Raksha Bandhan', subtitle: 'Holiday', category: 'holiday' },
      { day: 31, title: 'Field Trip', subtitle: 'Student Led Event', category: 'student-led' },
    ],
  },
  {
    id: '2026-09',
    month: 'September',
    shortMonth: 'Sep',
    year: 2026,
    daysInMonth: 30,
    startDayIndex: 1,
    theme: 'Water and Mindful Living',
    quote: 'Flow with purpose, pause with awareness, grow with mindfulness.',
    events: [
      { day: 4, title: "Teacher's Day Celebrations", subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 7, title: 'International Literacy Day', subtitle: 'Sapling', category: 'sapling' },
      { day: 8, title: 'Water Play Day', subtitle: 'Seed', category: 'seed' },
      { day: 9, title: 'Telangana Bhasha Dinotsavam', subtitle: 'Sapling & Bloom', category: 'sapling' },
      { day: 10, title: 'Nature Care Day', subtitle: 'Sprout', category: 'sprout' },
      { day: 12, title: 'Messy Fun Day & Grandparents Day', subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 14, title: 'Ganesh Chaturthi', subtitle: 'Holiday', category: 'holiday' },
      { day: 16, title: 'Sustainability Challenge', subtitle: 'Sapling', category: 'sapling' },
      { day: 18, title: 'Peace Circle', subtitle: 'Bloom', category: 'bloom' },
      { day: 25, title: 'Ganesh Visarjan', subtitle: 'Holiday', category: 'holiday' },
      { day: 26, title: 'PTC & Mentor PD', subtitle: 'Whole School', category: 'mentor-pd' },
      { day: 28, title: 'History Day', subtitle: 'Student Led Event', category: 'student-led' },
    ],
  },
  {
    id: '2026-10',
    month: 'October',
    shortMonth: 'Oct',
    year: 2026,
    daysInMonth: 31,
    startDayIndex: 3,
    theme: 'Peace, Non-violence and Well-being',
    quote: 'Peace begins in our hearts, grows in our actions, and creates a better world for all.',
    bannerNote: 'Dussehra Holidays: 11th October to 21st October (Both dates inclusive)',
    events: [
      { day: 2, title: 'Gandhi Jayanti', subtitle: 'Holiday', category: 'holiday' },
      { day: 3, title: 'Halloween', subtitle: 'Student Led Event', category: 'student-led' },
      { day: 6, title: 'Feelings Day', subtitle: 'Seed', category: 'seed' },
      { day: 7, title: 'Kindness Week', subtitle: 'Whole School', category: 'whole-school' },
      { day: 8, title: 'Kindness Week', subtitle: 'Whole School', category: 'whole-school' },
      { day: 9, title: 'Dancing Day', subtitle: 'Student Led Event', category: 'student-led' },
      ...expandRange(11, 21, 'Dussehra Holidays', 'holiday'),
      { day: 22, title: 'School Reopens', subtitle: 'Whole School', category: 'whole-school' },
      { day: 24, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 26, title: 'Peace Theatre', subtitle: 'Sapling', category: 'sapling' },
      { day: 27, title: 'Dialogue Circle', subtitle: 'Sprout', category: 'sprout' },
      { day: 28, title: 'MUN', subtitle: 'Bloom', category: 'bloom' },
      { day: 30, title: 'Halloween', subtitle: 'Student Led Event', category: 'student-led' },
      { day: 31, title: 'Flea Market', subtitle: 'Whole School Event', category: 'whole-school' },
    ],
  },
  {
    id: '2026-11',
    month: 'November',
    shortMonth: 'Nov',
    year: 2026,
    daysInMonth: 30,
    startDayIndex: 6,
    theme: 'Light, Joy and Gratitude',
    quote: 'When we shine with light, joy follows; when we show gratitude, the world becomes brighter.',
    events: [
      { day: 3, title: 'Video Game Day', subtitle: 'Student Led Event', category: 'student-led' },
      { day: 5, title: 'Light Play Day', subtitle: 'Seed', category: 'seed' },
      { day: 9, title: 'Diwali', subtitle: 'Holiday', category: 'holiday' },
      { day: 11, title: 'Gratitude Day', subtitle: 'Sprout', category: 'sprout' },
      { day: 13, title: "Children's Day Celebrations", subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 14, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 17, title: 'Joy Fest', subtitle: 'Sapling', category: 'sapling' },
      { day: 19, title: 'Reflection Circle', subtitle: 'Bloom', category: 'bloom' },
      { day: 24, title: 'Guru Nanak Jayanti', subtitle: 'Holiday', category: 'holiday' },
      { day: 28, title: 'Art Mela', subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 30, title: 'Halloween', subtitle: 'Student Led Event', category: 'student-led' },
    ],
  },
  {
    id: '2026-12',
    month: 'December',
    shortMonth: 'Dec',
    year: 2026,
    daysInMonth: 31,
    startDayIndex: 1,
    theme: 'Earth, Creativity, and Physical Expression',
    quote: 'When we care for the Earth, move our bodies, and express our creativity, we live life to the fullest.',
    bannerNote: 'Winter Break: 24 December 2026 – 3 January 2027 (School reopens on 4 January 2027)',
    events: [
      { day: 4, title: 'Death of Demon Day', subtitle: 'Student Led Event', category: 'student-led' },
      { day: 5, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 8, title: 'Movement Day', subtitle: 'Seed', category: 'seed' },
      { day: 10, title: 'Sports Fun', subtitle: 'Sprout', category: 'sprout' },
      { day: 12, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 15, title: 'Mini Olympics', subtitle: 'Sapling', category: 'sapling' },
      { day: 17, title: 'Leadership Games', subtitle: 'Bloom', category: 'bloom' },
      { day: 18, title: 'Sports Rehearsal', subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 19, title: 'Sports Fiesta & Term 2 PTC', subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 23, title: 'PTC', subtitle: 'Parent Teacher Conference', category: 'ptc' },
      ...expandRange(24, 31, 'Winter Break', 'holiday'),
    ],
  },
  {
    id: '2027-01',
    month: 'January',
    shortMonth: 'Jan',
    year: 2027,
    daysInMonth: 31,
    startDayIndex: 4,
    theme: 'Air, Movement & Celebration',
    quote: 'When we care for the air, move with joy, and celebrate together, we create a brighter and better world.',
    bannerNote: 'Sankranti Break: 14 – 17 January 2027',
    events: [
      ...expandRange(1, 3, 'Winter Break', 'holiday'),
      { day: 4, title: 'School Reopens', subtitle: 'Whole School', category: 'whole-school' },
      { day: 6, title: 'Movement Play', subtitle: 'Seed', category: 'seed' },
      { day: 8, title: 'Kite Day', subtitle: 'Sprout', category: 'sprout' },
      { day: 9, title: 'Parent Pickup by 8:00 AM', subtitle: 'Sapling & Bloom Only', category: 'sapling' },
      ...expandRange(14, 17, 'Sankranti Break', 'holiday'),
      { day: 20, title: 'Air Experiments', subtitle: 'Sapling', category: 'sapling' },
      { day: 22, title: 'Innovation Challenge', subtitle: 'Bloom', category: 'bloom' },
      { day: 23, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 26, title: 'Republic Day', subtitle: 'Holiday', category: 'holiday' },
      { day: 30, title: 'Winter Carnival & Fundraising', subtitle: 'Whole School Event', category: 'whole-school' },
    ],
  },
  {
    id: '2027-02',
    month: 'February',
    shortMonth: 'Feb',
    year: 2027,
    daysInMonth: 28,
    startDayIndex: 0,
    theme: 'STEM, S-T-E-M Learning and Inquiry',
    quote: 'Curiosity fuels discovery, Inquiry leads to understanding. STEM empowers us to imagine, innovate and inspire.',
    events: [
      { day: 5, title: 'Curiosity Play', subtitle: 'Seed', category: 'seed' },
      { day: 6, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 10, title: 'Discovery Day', subtitle: 'Sprout', category: 'sprout' },
      { day: 13, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 18, title: 'STEM Challenge', subtitle: 'Sapling', category: 'sapling' },
      { day: 24, title: 'Innovation Projects', subtitle: 'Bloom', category: 'bloom' },
      { day: 27, title: 'AI Day', subtitle: 'Student Led Event', category: 'student-led' },
    ],
  },
  {
    id: '2027-03',
    month: 'March',
    shortMonth: 'Mar',
    year: 2027,
    daysInMonth: 31,
    startDayIndex: 0,
    theme: 'Reflection & Celebration',
    quote: 'When we reflect on our journey and celebrate our growth, we inspire each other to reach new heights.',
    events: [
      { day: 4, title: 'My Year Reflection', subtitle: 'Seed', category: 'seed' },
      { day: 6, title: 'Mahashivratri', subtitle: 'Holiday', category: 'holiday' },
      { day: 8, title: 'Sharing Circle', subtitle: 'Sprout', category: 'sprout' },
      { day: 10, title: 'Eid Ul Fitr', subtitle: 'Holiday', category: 'holiday' },
      { day: 12, title: 'Exhibition of Learning', subtitle: 'Whole School Event', category: 'whole-school' },
      { day: 13, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 18, title: 'Growth Showcase', subtitle: 'Sapling', category: 'sapling' },
      { day: 19, title: 'War Day', subtitle: 'Student Led Event', category: 'student-led' },
      { day: 20, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 22, title: 'Holi', subtitle: 'Holiday', category: 'holiday' },
      { day: 23, title: 'Leadership Reflection', subtitle: 'Bloom', category: 'bloom' },
      { day: 26, title: 'Good Friday', subtitle: 'Holiday', category: 'holiday' },
    ],
  },
  {
    id: '2027-04',
    month: 'April',
    shortMonth: 'Apr',
    year: 2027,
    daysInMonth: 30,
    startDayIndex: 3,
    theme: 'Closure & Transition',
    quote: 'Every ending is a new beginning. A time to reflect, celebrate, and step forward with confidence.',
    bannerNote: 'Year-End Progress: 19 – 22 April 2027 · Last Working Day for Students: 23 April 2027',
    events: [
      { day: 7, title: 'Ugadi', subtitle: 'Holiday', category: 'holiday' },
      { day: 8, title: 'Growing Up Day', subtitle: 'Seed', category: 'seed' },
      { day: 10, title: 'Mentor PD', subtitle: 'Brown', category: 'mentor-pd' },
      { day: 12, title: 'Moving Up Day', subtitle: 'Sprout', category: 'sprout' },
      { day: 15, title: 'Transition Circle', subtitle: 'Sapling', category: 'sapling' },
      { day: 16, title: 'Final Reflection', subtitle: 'Bloom', category: 'bloom' },
      { day: 17, title: 'My Progress Day', subtitle: 'SLC', category: 'slc' },
      ...expandRange(19, 22, 'Year-End Progress', 'whole-school'),
      { day: 23, title: 'Last Working Day for Students', subtitle: 'Whole School', category: 'whole-school' },
    ],
  },
]

export const SCHOOL_HOLIDAYS_2026_27: SchoolHolidayItem[] = [
  { date: '11 July 2026', day: 'Saturday', holiday: 'School Holiday (Children)' },
  { date: '10 August 2026', day: 'Monday', holiday: 'Bonalu (State Holiday)' },
  { date: '15 August 2026', day: 'Saturday', holiday: 'Independence Day' },
  { date: '26 August 2026', day: 'Wednesday', holiday: 'Milad un-Nabi' },
  { date: '28 August 2026', day: 'Friday', holiday: 'Raksha Bandhan' },
  { date: '14 September 2026', day: 'Monday', holiday: 'Ganesh Chaturthi' },
  { date: '25 September 2026', day: 'Friday', holiday: 'Ganesh Visarjan' },
  { date: '2 October 2026', day: 'Friday', holiday: 'Gandhi Jayanti' },
  {
    date: '11 – 21 October 2026',
    day: 'Sunday – Wednesday',
    holiday: 'Dussehra Holidays',
    note: 'Both dates inclusive',
    highlight: 'warm',
  },
  { date: '9 November 2026', day: 'Monday', holiday: 'Diwali' },
  { date: '24 November 2026', day: 'Tuesday', holiday: 'Guru Nanak Jayanti' },
  {
    date: '24 December 2026 – 3 January 2027',
    day: 'Thu – Sun',
    holiday: 'Winter Break',
    note: 'School reopens on 4 January 2027',
    highlight: 'cool',
  },
  {
    date: '14 – 17 January 2027',
    day: 'Thursday – Sunday',
    holiday: 'Sankranti Break',
    highlight: 'warm',
  },
  { date: '26 January 2027', day: 'Tuesday', holiday: 'Republic Day' },
  { date: '6 March 2027', day: 'Saturday', holiday: 'Maha Shivaratri' },
  { date: '10 March 2027', day: 'Wednesday', holiday: 'Eid-ul-Fitr' },
  { date: '22 March 2027', day: 'Monday', holiday: 'Holi' },
  { date: '26 March 2027', day: 'Friday', holiday: 'Good Friday' },
  { date: '7 April 2027', day: 'Wednesday', holiday: 'Ugadi' },
]

export const HOLIDAYS_PARENT_NOTE =
  'Holidays are a time to relax, reconnect and create beautiful memories together. Wishing you and your family happiness and good health always.'
