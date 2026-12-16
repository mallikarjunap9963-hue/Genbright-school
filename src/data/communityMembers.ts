export interface MentorMember {
  id: string
  name: string
  role: string
  sectionTag: string
  image: string
  objectPosition: string
  description: string
  focusAreas: string[]
}

export const COMMUNITY_MENTORS: MentorMember[] = [
  {
    id: 'mentor-saritha',
    name: 'SARITHA NARMETHA',
    role: 'HOA (HEAD OF ADMINISTRATION)',
    sectionTag: 'Our Mentors',
    image: '/images/scene-07-leader-04-hd.jpg',
    objectPosition: '50% 18%',
    description:
      'Oversees school administration, daily campus coordination, and parent-school communication at GenBright World School so families and mentors experience warm, seamless support every day.',
    focusAreas: [
      'School Administration & Campus Systems',
      'Parent Communication & Family Support',
      'Daily Operational Coordination',
    ],
  },
  {
    id: 'mentor-abinaya',
    name: 'ABINAYA P',
    role: 'LEAD MENTOR',
    sectionTag: 'Our Mentors',
    image: '/images/mentor-abinaya.jpg',
    objectPosition: '50% 15%',
    description:
      'Guides mentoring practices across learning spaces, supporting educators and learners in cultivating curiosity, whole-child growth, and thoughtful inquiry at GenBright World School.',
    focusAreas: [
      'Curriculum & Inquiry Mentoring',
      'Educator Guidance & Classroom Culture',
      'Whole-Child Progress & Reflection',
    ],
  },
  {
    id: 'mentor-neelima',
    name: 'Neelima Goel',
    role: 'Downtime Lead | AI Learning Lead',
    sectionTag: 'Our Mentors',
    image: '/images/mentor-neelima.jpg',
    objectPosition: '50% 15%',
    description:
      'Leads mindful downtime experiences and AI Learning initiatives at GenBright, balancing restorative reflection with responsible, future-ready exploration across learning stages.',
    focusAreas: [
      'Mindful Downtime & Student Wellbeing',
      'AI Learning Integration & Exploration',
      'Reflective Habits & Responsible Tech',
    ],
  },
]
