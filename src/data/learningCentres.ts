export type LearningCentreCategoryId =
  | 'all'
  | 'nature-making-arts'
  | 'future-inquiry'
  | 'community-wellbeing'

export interface LearningCentreCategory {
  id: LearningCentreCategoryId
  label: string
  shortLabel: string
}

export interface LearningCentreItem {
  num: string
  code: string
  name: string
  tagline: string
  description: string
  extendedCopy: string
  highlights: readonly [string, string, string]
  pillarTag: string
  category: Exclude<LearningCentreCategoryId, 'all'>
  imageUrl: string
  badgeColor: string
  themeColor: string
  themeBgLight: string
  key: string
}

export const LEARNING_CENTRE_CATEGORIES: readonly LearningCentreCategory[] = [
  { id: 'all', label: 'All 13 Centres', shortLabel: 'All' },
  { id: 'nature-making-arts', label: 'Nature, Making, Arts & Movement', shortLabel: 'Create & Move' },
  { id: 'future-inquiry', label: 'Technology, Assessment & Pathways', shortLabel: 'Future & Inquiry' },
  { id: 'community-wellbeing', label: 'Community, Wellbeing & Mentorship', shortLabel: 'Care & Community' },
] as const

export const LEARNING_CENTRES_FULL_DATA: readonly LearningCentreItem[] = [
  {
    num: '01',
    code: 'FARM',
    name: 'Eco-Habitat',
    tagline: 'Where the earth becomes a teacher.',
    description: 'Observe ecosystems, grow plants and practise environmental responsibility.',
    extendedCopy:
      'Learners step outdoors to care for living soil, seasonal crops, and campus biodiversity—understanding patience, interdependence, and ecological stewardship firsthand.',
    highlights: ['Seasonal planting & harvesting', 'Soil, water & habitat observation', 'Composting & zero-waste care'],
    pillarTag: 'THINK · MOVE · PAUSE',
    category: 'nature-making-arts',
    imageUrl: '/images/gallery-motion-nature.jpg',
    badgeColor: '#1b4332',
    themeColor: '#1b4332',
    themeBgLight: '#e8f5e9',
    key: 'ecology',
  },
  {
    num: '02',
    code: 'FRAME',
    name: 'Makers Space',
    tagline: 'Where an idea becomes something you can hold.',
    description: 'Design, construct, test and improve while building persistence.',
    extendedCopy:
      'From sketches to working prototypes, children measure, build, tinker, and iterate with real tools and materials—discovering that mistakes are part of every good design.',
    highlights: ['Prototyping & hands-on building', 'Design thinking & iteration', 'Applied maths & mechanics'],
    pillarTag: 'THINK · MOVE',
    category: 'nature-making-arts',
    imageUrl: '/images/scene-08-centre-making-hd.jpg',
    badgeColor: '#e5a93c',
    themeColor: '#b45309',
    themeBgLight: '#fef3c7',
    key: 'making',
  },
  {
    num: '03',
    code: 'FLOW',
    name: 'Art Skills',
    tagline: 'Where imagination finds its own language.',
    description: 'Explore artistic expression, creativity and fine motor development.',
    extendedCopy:
      'Visual arts, clay, textiles, music, and expressive media give every learner ways to observe closely, experiment boldly, and communicate ideas beyond words.',
    highlights: ['Drawing, painting & sculpting', 'Music, rhythm & craft traditions', 'Visual storytelling & exhibitions'],
    pillarTag: 'FEEL · PAUSE',
    category: 'nature-making-arts',
    imageUrl: '/images/scene-08-centre-art-hd.jpg',
    badgeColor: '#e05338',
    themeColor: '#c2410c',
    themeBgLight: '#ffedd5',
    key: 'art',
  },
  {
    num: '04',
    code: 'FORM',
    name: 'AI in Learning',
    tagline: 'Where children question technology, not merely use it.',
    description: 'Develop digital literacy, computational thinking and responsible technology habits.',
    extendedCopy:
      'Learners explore how algorithms, coding, robotics, and AI systems work—building ethical judgement, problem-solving habits, and mindful digital citizenship.',
    highlights: ['Computational thinking & coding', 'AI curiosity & ethical inquiry', 'Responsible digital habits'],
    pillarTag: 'THINK · PAUSE',
    category: 'future-inquiry',
    imageUrl: '/images/scene-08-centre-ai-hd.jpg',
    badgeColor: '#0f2d59',
    themeColor: '#0f2d59',
    themeBgLight: '#eff6ff',
    key: 'ai',
  },
  {
    num: '05',
    code: 'FEED',
    name: 'Community Initiative',
    tagline: 'Where compassion becomes action.',
    description: 'Practise empathy, sharing, service and social responsibility.',
    extendedCopy:
      'Children notice real needs around them and collaborate on meaningful neighbourhood and campus initiatives—turning kindness into sustained civic responsibility.',
    highlights: ['Student-led service projects', 'Local community partnerships', 'Sharing & civic stewardship'],
    pillarTag: 'FEEL · MOVE',
    category: 'community-wellbeing',
    imageUrl: '/images/scene-08-centre-community-hd.jpg',
    badgeColor: '#1e3a2f',
    themeColor: '#1e3a2f',
    themeBgLight: '#e6f4ea',
    key: 'community',
  },
  {
    num: '06',
    code: 'FELLOW',
    name: 'Mixed-Age Learning',
    tagline: 'Where every child can learn and teach.',
    description: 'Build peer mentoring, cooperation, leadership and respect.',
    extendedCopy:
      'Older and younger learners come together for reading circles, collaborative studios, and shared challenges—nurturing patience, confidence, and natural leadership.',
    highlights: ['Cross-stage buddy reading & labs', 'Peer mentoring & collaboration', 'Empathy across age groups'],
    pillarTag: 'FEEL · THINK',
    category: 'community-wellbeing',
    imageUrl: '/images/scene-08-centre-mixed-age-hd.jpg',
    badgeColor: '#f1b844',
    themeColor: '#b45309',
    themeBgLight: '#fef3c7',
    key: 'mixed-age',
  },
  {
    num: '07',
    code: 'FLIP',
    name: 'Assessment',
    tagline: 'Where progress is a journey, not a label.',
    description: 'Use observations, evidence and feedback to understand next steps.',
    extendedCopy:
      'Instead of reducing growth to comparison, learners compile portfolios, reflect with mentors, and use constructive feedback to chart clear, motivating next steps.',
    highlights: ['Evidence portfolios & reflections', 'Student-led progress conferences', 'Formative mentor feedback'],
    pillarTag: 'THINK · PAUSE',
    category: 'future-inquiry',
    imageUrl: '/images/scene-08-centre-assessment-hd.jpg',
    badgeColor: '#d9532f',
    themeColor: '#c2410c',
    themeBgLight: '#ffedd5',
    key: 'assessment',
  },
  {
    num: '08',
    code: 'FORGE',
    name: 'Industry Connect',
    tagline: 'Where learning meets the world of work.',
    description: 'Explore professions, practical applications and real-world processes.',
    extendedCopy:
      'Architects, makers, scientists, chefs, and entrepreneurs engage with learners through dialogues and field inquiries—connecting classroom concepts to real vocations.',
    highlights: ['Practitioner talks & workshops', 'Workplace & studio field visits', 'Real-world problem briefs'],
    pillarTag: 'THINK · MOVE',
    category: 'future-inquiry',
    imageUrl: '/images/scene-08-centre-industry-hd.jpg',
    badgeColor: '#6a1b9a',
    themeColor: '#6a1b9a',
    themeBgLight: '#f3e8ff',
    key: 'industry',
  },
  {
    num: '09',
    code: 'FLY',
    name: 'College Connect',
    tagline: 'Where curiosity meets future possibilities.',
    description: 'Discover research, higher education and different fields of study.',
    extendedCopy:
      'Growing learners encounter university disciplines, research habits, and diverse academic pathways early—expanding their horizon of what they might one day study.',
    highlights: ['Early research & inquiry habits', 'Exposure to diverse disciplines', 'Academic mentorship & horizons'],
    pillarTag: 'THINK · PAUSE',
    category: 'future-inquiry',
    imageUrl: '/images/academically-prepared-students-hd.jpg',
    badgeColor: '#1565c0',
    themeColor: '#1565c0',
    themeBgLight: '#e0f2fe',
    key: 'higher-education',
  },
  {
    num: '10',
    code: 'FIT',
    name: 'Sports',
    tagline: 'Where movement builds more than strength.',
    description: 'Develop coordination, resilience, teamwork and physical confidence.',
    extendedCopy:
      'Structured athletics, courts, track, and joyful outdoor play help every child experience fair play, stamina, bodily confidence, and the joy of moving together.',
    highlights: ['Athletics, court & field sports', 'Coordination, agility & stamina', 'Teamwork & fair-play character'],
    pillarTag: 'MOVE · FEEL',
    category: 'nature-making-arts',
    imageUrl: '/images/scene-08-centre-sports-hd.jpg',
    badgeColor: '#2e7d32',
    themeColor: '#2e7d32',
    themeBgLight: '#e8f5e9',
    key: 'sports',
  },
  {
    num: '11',
    code: 'FOCUS',
    name: 'Teacher Development',
    tagline: 'Where educators never stop learning.',
    description: 'Strengthen mentoring through reflection and professional learning.',
    extendedCopy:
      'When educators remain curious learners themselves, classrooms come alive. Mentors collaborate weekly on pedagogy, child observation, and reflective practice.',
    highlights: ['Ongoing pedagogical research', 'Collaborative lesson design', 'Child-centred mentor coaching'],
    pillarTag: 'THINK · PAUSE',
    category: 'community-wellbeing',
    imageUrl: '/images/scene-13-educator-mentoring-hd.jpg',
    badgeColor: '#d97706',
    themeColor: '#b45309',
    themeBgLight: '#fef3c7',
    key: 'teacher',
  },
  {
    num: '12',
    code: 'FOSTER',
    name: 'Emotional Intelligence',
    tagline: 'Where every feeling deserves understanding.',
    description: 'Recognise emotions, practise empathy and learn self-regulation.',
    extendedCopy:
      'Guided circle times, quiet reflection corners, and pastoral mentoring help children name feelings, navigate friendships, and build calm inner resilience.',
    highlights: ['Circle time & active listening', 'Mindfulness & self-regulation', 'Conflict resolution & empathy'],
    pillarTag: 'FEEL · PAUSE',
    category: 'community-wellbeing',
    imageUrl: '/images/scene-08-centre-wellbeing-hd.jpg',
    badgeColor: '#be185d',
    themeColor: '#be185d',
    themeBgLight: '#fce7f3',
    key: 'wellbeing',
  },
  {
    num: '13',
    code: 'FIX',
    name: 'Parent Partnership',
    tagline: 'Where home and school grow together.',
    description: 'Encourage communication, participation and collaborative support.',
    extendedCopy:
      'Children thrive when adults around them walk in trust. Regular dialogues, workshops, and shared campus moments unite families and mentors around each child.',
    highlights: ['Transparent mentor-parent dialogue', 'Parent learning circles & events', 'Aligned home-school growth support'],
    pillarTag: 'FEEL · THINK',
    category: 'community-wellbeing',
    imageUrl: '/images/scene-06-circle-assembly-hd.jpg',
    badgeColor: '#132c20',
    themeColor: '#132c20',
    themeBgLight: '#e6f4ea',
    key: 'partnership',
  },
]
