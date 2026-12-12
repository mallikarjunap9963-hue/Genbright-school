export type EventCategory =
  | 'Learning & Exploration'
  | 'Celebrations & Special Events'
  | 'Community & Connections'

export type EventCategoryFilter = 'All' | EventCategory

export const EVENT_CATEGORIES: readonly EventCategoryFilter[] = [
  'All',
  'Learning & Exploration',
  'Celebrations & Special Events',
  'Community & Connections',
] as const

export interface EventImage {
  src: string
  alt: string
}

export interface EventNewsItem {
  id: number
  slug: string
  title: string
  date?: string
  category?: EventCategory
  description: string
  image: EventImage
  gallery: EventImage[]
}

export const EVENTS_NEWS_ITEMS: EventNewsItem[] = [
  {
    id: 1,
    slug: 'summer-camp-2026',
    title: 'Summer Camp 2026 – A Summer of Discovery',
    date: 'April – May 2026',
    category: 'Learning & Exploration',
    description:
      'A summer filled with creativity, exploration and joyful learning! From art and drama to calligraphy, writing and hands-on money activities, our young learners discovered new interests and explored their creativity. What began as a summer of fun became the beginning of many lifelong learning journeys at GenBright.',
    image: {
      src: '/images/gallery/summer-camp-05.jpg',
      alt: 'Summer Camp 2026 – Learners and mentors gathered in the courtyard circle at GenBright World School',
    },
    gallery: [
      {
        src: '/images/gallery/summer-camp-16.jpg',
        alt: 'Learners creating watercolor artwork under the GenBright campus canopy',
      },
      {
        src: '/images/gallery/summer-camp-19.jpg',
        alt: 'Drama, music and joyful group movement in the GenBright courtyard',
      },
      {
        src: '/images/gallery/summer-camp-07.jpg',
        alt: 'Hands-on culinary and creative table activities during summer camp',
      },
    ],
  },
  {
    id: 2,
    slug: 'ramoji-film-city',
    title: 'Ramoji Film City – Learning Beyond the Classroom',
    category: 'Learning & Exploration',
    description:
      'An exciting day of adventure, imagination and discovery! Our learners joined the children of SVGS, Chennai, for an unforgettable excursion to Ramoji Film City. From exploring iconic film sets to experiencing the magic of cinema, the trip brought storytelling, creativity and friendship to life.',
    image: {
      src: '/images/news-events/stage-gathering.webp',
      alt: 'Ramoji Film City – Learning Beyond the Classroom',
    },
    gallery: [
      {
        src: '/images/news-events/field-group.webp',
        alt: 'GenBright learners on an outdoor excursion',
      },
      {
        src: '/images/news-events/school-gathering.webp',
        alt: 'Learners gathering together during the trip',
      },
      {
        src: '/images/scene-15-next-chapter-buses-hd.jpg',
        alt: 'School excursion buses at GenBright World School',
      },
    ],
  },
  {
    id: 3,
    slug: 'cultural-extravaganza',
    title: 'Cultural Extravaganza – Celebrating Friendship',
    category: 'Community & Connections',
    description:
      'A beautiful coming together of cultures, creativity and connection! Learners from SVGS, Chennai, and GenBright World School shared a memorable day filled with movies, nature-based activities, interactive experiences and fun. A celebration of friendship and learning beyond boundaries!',
    image: {
      src: '/images/scene-06-circle-assembly-hd.jpg',
      alt: 'Cultural Extravaganza – Celebrating Friendship',
    },
    gallery: [
      {
        src: '/images/news-events/school-community.webp',
        alt: 'Learners celebrating friendship and community',
      },
      {
        src: '/images/news-events/garden-learning.webp',
        alt: 'Nature-based interactive experiences outdoors',
      },
      {
        src: '/images/news-events/outdoor-activity.webp',
        alt: 'Learners sharing interactive activities together',
      },
    ],
  },
  {
    id: 4,
    slug: 'young-entrepreneurs-market',
    title: "Young Entrepreneurs' Market – Little Minds, Big Ideas!",
    date: '14 November 2026',
    category: 'Celebrations & Special Events',
    description:
      "Our first Young Entrepreneurs' Market brought creativity and business to life! Young entrepreneurs showcased handmade creations, artwork, pottery and delicious treats through their own stalls. From pricing products to handling money and interacting with customers, children experienced the exciting world of entrepreneurship firsthand.",
    image: {
      src: '/images/scene-08-centre-making-hd.jpg',
      alt: "Young Entrepreneurs' Market – Little Minds, Big Ideas!",
    },
    gallery: [
      {
        src: '/images/gallery/summer-camp-03.jpg',
        alt: 'Clay modelling and handmade creations crafted by young makers',
      },
      {
        src: '/images/scene-08-centre-art-hd.jpg',
        alt: 'Creative artwork and pottery crafted by learners',
      },
      {
        src: '/images/news-events/outdoor-activity.webp',
        alt: 'Interactive stalls and hands-on learning',
      },
    ],
  },
  {
    id: 5,
    slug: 'halloween-celebration',
    title: 'Halloween Celebration – Spooky Fun, Endless Learning!',
    category: 'Celebrations & Special Events',
    description:
      'A little spooky, a lot of fun! Our Halloween celebration brought together creativity, curiosity and festive excitement. From pumpkin carving and mummifying games to a spooky movie experience and trick-or-treat adventures, it was a day filled with laughter and memorable moments.',
    image: {
      src: '/images/news-events/outdoor-activity.webp',
      alt: 'Halloween Celebration – Spooky Fun, Endless Learning!',
    },
    gallery: [
      {
        src: '/images/news-events/table-activity.webp',
        alt: 'Festive crafts and hands-on celebration activities',
      },
      {
        src: '/images/gallery-motion-play.jpg',
        alt: 'Laughter and memorable play moments',
      },
      {
        src: '/images/news-events/creative-movement.webp',
        alt: 'Learners enjoying festive indoor activities',
      },
    ],
  },
  {
    id: 6,
    slug: 'show-and-tell',
    title: 'Show and Tell – Every Story Matters!',
    category: 'Community & Connections',
    description:
      'Every object has a story, and every child has a voice! Through our Show and Tell activity, learners shared their favourite objects, expressed their thoughts and listened to one another. An engaging experience that encouraged communication, confidence and self-expression.',
    image: {
      src: '/images/scene-03-learner-project-hd.jpg',
      alt: 'Show and Tell – Every Story Matters!',
    },
    gallery: [
      {
        src: '/images/news-events/classroom-gathering.webp',
        alt: 'Learners listening and sharing stories in the classroom',
      },
      {
        src: '/images/academically-prepared-students-hd.jpg',
        alt: 'Children expressing thoughts and discussing ideas',
      },
      {
        src: '/images/handson-classroom-desks.jpg',
        alt: 'Classroom presentation and collaborative dialogue',
      },
    ],
  },
  {
    id: 7,
    slug: 'bansilalpet-stepwell',
    title: 'Exploring History – Field Trip to Bansilalpet Stepwell',
    category: 'Learning & Exploration',
    description:
      'Learning came alive at the historic Bansilalpet Stepwell! Our learners explored its architecture, discovered traditional water conservation methods and observed the engineering behind its construction. A wonderful opportunity to connect history, science and real-world learning.',
    image: {
      src: '/images/news-events/field-group.webp',
      alt: 'Exploring History – Field Trip to Bansilalpet Stepwell',
    },
    gallery: [
      {
        src: '/images/gallery-motion-discovery.jpg',
        alt: 'Learners observing and discovering on location',
      },
      {
        src: '/images/news-events/school-gathering.webp',
        alt: 'Group learning during the heritage excursion',
      },
      {
        src: '/images/handson-students-courtyard.jpg',
        alt: 'Students exploring architectural spaces together',
      },
    ],
  },
  {
    id: 8,
    slug: 'independence-day',
    title: 'Independence Day – Celebrating Freedom and Courage!',
    category: 'Celebrations & Special Events',
    description:
      'A day filled with pride, patriotism and reflection! Our learners celebrated Independence Day through a march past, inspiring role plays as freedom fighters and patriotic songs. The celebration encouraged children to understand the values of freedom, courage and responsibility.',
    image: {
      src: '/images/news-events/school-gathering.webp',
      alt: 'Independence Day – Celebrating Freedom and Courage!',
    },
    gallery: [
      {
        src: '/images/news-events/track-activity.webp',
        alt: 'Learners participating in outdoor march past',
      },
      {
        src: '/images/news-events/stage-gathering.webp',
        alt: 'Role plays and patriotic performances on stage',
      },
      {
        src: '/images/handson-students-courtyard.jpg',
        alt: 'Students gathered together on campus',
      },
    ],
  },
  {
    id: 9,
    slug: 'our-first-parent-teacher-meeting',
    title: 'Our First Parent-Teacher Meeting – Learning Together',
    category: 'Community & Connections',
    description:
      "Building stronger connections between parents and educators! Our first Parent-Teacher Meeting explored the impact of rewards and punishments on children's learning and behaviour. Interactive Science, Mathematics and English activities gave parents a glimpse into our learning approach, followed by joyful sports activities.",
    image: {
      src: '/images/scene-12-community-partners-hd.jpg',
      alt: 'Our First Parent-Teacher Meeting – Learning Together',
    },
    gallery: [
      {
        src: '/images/news-events/classroom-gathering.webp',
        alt: 'Parents and educators collaborating in the classroom',
      },
      {
        src: '/images/news-events/sports-practice.webp',
        alt: 'Joyful sports activities shared with families',
      },
      {
        src: '/images/community-mentors-collaboration.jpg',
        alt: 'Interactive discussions with GenBright educators',
      },
    ],
  },
  {
    id: 10,
    slug: 'navratri',
    title: 'Navratri – A Night of Music, Dance and Togetherness!',
    category: 'Celebrations & Special Events',
    description:
      'Celebrating the spirit of Navratri through music, tradition and community! Our Dandiya Night brought children, parents, teachers and neighbours together for an evening of bhajans, music and vibrant dance. A beautiful celebration of culture and togetherness.',
    image: {
      src: '/images/news-events/music-practice.webp',
      alt: 'Navratri – A Night of Music, Dance and Togetherness!',
    },
    gallery: [
      {
        src: '/images/news-events/school-community.webp',
        alt: 'Families and community celebrating together',
      },
      {
        src: '/images/news-events/creative-movement.webp',
        alt: 'Vibrant dance and joyful movement',
      },
      {
        src: '/images/scene-06-circle-assembly-hd.jpg',
        alt: 'Community gathering in celebration',
      },
    ],
  },
  {
    id: 11,
    slug: 'medical-camp',
    title: 'Medical Camp – Building Healthy Habits Through Experience',
    category: 'Community & Connections',
    description:
      'Making healthcare a familiar and positive experience! Our medical camp encouraged children to explore basic health check-ups at their own pace. Through interactions with the doctor and conversations about nutrition and well-being, learners discovered the importance of caring for their health.',
    image: {
      src: '/images/scene-08-centre-wellbeing-hd.jpg',
      alt: 'Medical Camp – Building Healthy Habits Through Experience',
    },
    gallery: [
      {
        src: '/images/transitions-care-mentor.jpg',
        alt: 'Caring guidance and calm interactions with learners',
      },
      {
        src: '/images/gallery/summer-camp-09.jpg',
        alt: 'Children and educators sharing nutritious meals together outdoors',
      },
      {
        src: '/images/scene-13-educator-guidance-hd.jpg',
        alt: 'Supportive environment encouraging healthy habits',
      },
    ],
  },
  {
    id: 12,
    slug: 'traditional-day',
    title: "Traditional Day – Celebrating India's Cultural Diversity!",
    category: 'Celebrations & Special Events',
    description:
      "A celebration of colours, cultures and traditions! Our Traditional Day introduced children to India's diverse clothing styles and cultural expressions. Through dressing up and exploring traditional attire, learners celebrated individuality, cultural awareness and self-appreciation.",
    image: {
      src: '/images/news-events/school-community.webp',
      alt: "Traditional Day – Celebrating India's Cultural Diversity!",
    },
    gallery: [
      {
        src: '/images/news-events/stage-gathering.webp',
        alt: 'Cultural expressions celebrated together on campus',
      },
      {
        src: '/images/news-events/music-practice.webp',
        alt: 'Exploring traditional Indian culture and heritage',
      },
      {
        src: '/images/news-events/school-gathering.webp',
        alt: 'Learners and families celebrating diversity together',
      },
    ],
  },
  {
    id: 13,
    slug: 'india-map-project',
    title: 'India Map Project – Discovering the Diversity of India!',
    category: 'Learning & Exploration',
    description:
      'From mountains and rivers to lakes and oceans, our learners explored the geographical wonders of India through a creative map project. With colouring, decorating and hands-on exploration, geography became an exciting journey of discovery!',
    image: {
      src: '/images/scene-09-motion-montessori-map-hd.jpg',
      alt: 'India Map Project – Discovering the Diversity of India!',
    },
    gallery: [
      {
        src: '/images/news-events/table-activity.webp',
        alt: 'Colouring and decorating hands-on map projects',
      },
      {
        src: '/images/scene-02-happy-craft-hd.jpg',
        alt: 'Creative geography exploration in the classroom',
      },
      {
        src: '/images/handson-classroom-desks.jpg',
        alt: 'Learners working together on classroom projects',
      },
    ],
  },
  {
    id: 14,
    slug: 'teachers-day',
    title: "Teachers' Day – When Learners Became Teachers!",
    category: 'Celebrations & Special Events',
    description:
      "What happens when children take the lead in the classroom? This Teachers' Day, our learners stepped into the role of teachers, experiencing the responsibilities of guiding, listening and leading. A meaningful role reversal that encouraged independence, ownership and responsibility.",
    image: {
      src: '/images/news-events/classroom-gathering.webp',
      alt: "Teachers' Day – When Learners Became Teachers!",
    },
    gallery: [
      {
        src: '/images/scene-12-community-educators-hd.jpg',
        alt: 'Celebrating GenBright mentors and educators',
      },
      {
        src: '/images/assessment-flip-mentor-students.jpg',
        alt: 'Mentors and learners sharing classroom leadership',
      },
      {
        src: '/images/handson-classroom-desks.jpg',
        alt: 'Learners guiding and listening in the classroom',
      },
    ],
  },
  {
    id: 15,
    slug: 'messy-fun-day',
    title: 'Messy Fun Day – Where Play Meets Learning!',
    category: 'Community & Connections',
    description:
      'Messy Fun Day was all about laughter, participation and togetherness! Our young learners took the lead by introducing games and inviting parents to participate. Through playful challenges and shared experiences, families discovered the joy of learning through play.',
    image: {
      src: '/images/scene-04-sandbox-inquiry-hd.jpg',
      alt: 'Messy Fun Day – Where Play Meets Learning!',
    },
    gallery: [
      {
        src: '/images/gallery/summer-camp-03.jpg',
        alt: 'Hands-on clay sculpting and joyful sensory play',
      },
      {
        src: '/images/gallery/summer-camp-14.jpg',
        alt: 'Learners exploring creative table activities outdoors under the trees',
      },
      {
        src: '/images/section-04-nature-play.jpg',
        alt: 'Joyful sensory play in the GenBright outdoor space',
      },
    ],
  },
  {
    id: 16,
    slug: 'second-parent-teacher-meeting',
    title: 'Second Parent-Teacher Meeting – From Criticism to Appreciation',
    category: 'Community & Connections',
    description:
      'A meaningful conversation about nurturing confident and independent learners! Our second Parent-Teacher Meeting explored the shift from Criticism, Control and Comparison to Acknowledgement, Appreciation and Allowing. Through interactive activities and conversations with mentors, parents reflected on building stronger, more empathetic connections with children.',
    image: {
      src: '/images/scene-13-educator-mentoring-hd.jpg',
      alt: 'Second Parent-Teacher Meeting – From Criticism to Appreciation',
    },
    gallery: [
      {
        src: '/images/scene-13-educator-mentorship-hd.jpg',
        alt: 'Reflective conversations with mentors',
      },
      {
        src: '/images/community-mentors-collaboration.jpg',
        alt: 'Parents and educators collaborating together',
      },
      {
        src: '/images/scene-12-community-partners-hd.jpg',
        alt: 'Building empathetic partnerships between home and school',
      },
    ],
  },
  {
    id: 17,
    slug: 'peace-circle',
    title: 'Peace Circle – Every Perspective Matters!',
    description:
      'What does peace mean to you? Our learners came together for a meaningful Peace Circle as part of the Academic Calendar activities. Different perspectives sparked active discussions, brainstorming and thoughtful reflections, creating a space where every voice mattered and every idea was valued.',
    image: {
      src: '/images/scene-08-centre-mixed-age-hd.jpg',
      alt: 'Peace Circle – Every Perspective Matters!',
    },
    gallery: [
      {
        src: '/images/scene-06-circle-assembly-hd.jpg',
        alt: 'Learners gathered in a circle sharing reflections',
      },
      {
        src: '/images/news-events/classroom-gathering.webp',
        alt: 'Active discussion and listening in the circle',
      },
      {
        src: '/images/educator-journey-collab.jpg',
        alt: 'Thoughtful dialogue where every perspective is valued',
      },
    ],
  },
  {
    id: 18,
    slug: 'dancing-day',
    title: 'Dancing Day – Learners Lead the Way!',
    category: 'Celebrations & Special Events',
    description:
      'From choosing favourite songs and coordinating with adults to shuffling playlists and hosting as MCs, our learners took charge of their first student-led event! A celebration of dance, teamwork, leadership and ownership, where learners turned their ideas into an unforgettable experience.',
    image: {
      src: '/images/news-events/creative-movement.webp',
      alt: 'Dancing Day – Learners Lead the Way!',
    },
    gallery: [
      {
        src: '/images/gallery/summer-camp-19.jpg',
        alt: 'Learners dancing together in a joyful circle on campus',
      },
      {
        src: '/images/gallery/summer-camp-20.jpg',
        alt: 'Expressive movement and collaborative celebration with mentors',
      },
      {
        src: '/images/news-events/stage-gathering.webp',
        alt: 'Learners hosting and coordinating together',
      },
    ],
  },
  {
    id: 19,
    slug: 'gandipet-lake-and-park',
    title: 'Gandipet Lake & Park – Exploring the World of Water!',
    category: 'Learning & Exploration',
    description:
      'As part of our Academic Calendar theme, Water and Water Bodies, learners explored Gandipet Lake and its surrounding ecosystem. Through real-world observations, they discovered the significance of the lake, its water storage capacity and its role in the environment. Learning about water bodies, one experience at a time!',
    image: {
      src: '/images/scene-14-archives-nature-pavilion-hd.jpg',
      alt: 'Gandipet Lake & Park – Exploring the World of Water!',
    },
    gallery: [
      {
        src: '/images/gallery-motion-nature.jpg',
        alt: 'Observing nature and ecosystems outdoors',
      },
      {
        src: '/images/news-events/garden-learning.webp',
        alt: 'Real-world environmental learning',
      },
      {
        src: '/images/news-events/field-group.webp',
        alt: 'Learners exploring water bodies on a field trip',
      },
    ],
  },
  {
    id: 20,
    slug: 'little-makers-flea-market',
    title: "Little Makers' Flea Market – Little Ideas, Big Ventures!",
    category: 'Community & Connections',
    description:
      "Our first Young Entrepreneurs' Market brought creativity, confidence and entrepreneurship to life! Learners from GenBright and SVGS showcased handmade creations, artwork, pottery and homemade treats through their own stalls. From setting prices and handling transactions to interacting with customers, our young entrepreneurs experienced the world of business through hands-on learning. A marketplace powered by little minds and big ideas!",
    image: {
      src: '/images/scene-08-centre-art-hd.jpg',
      alt: "Little Makers' Flea Market – Little Ideas, Big Ventures!",
    },
    gallery: [
      {
        src: '/images/scene-08-centre-making-hd.jpg',
        alt: 'Young makers showcasing handmade creations',
      },
      {
        src: '/images/news-events/table-activity.webp',
        alt: 'Setting up stalls with crafts, artwork and pottery',
      },
      {
        src: '/images/scene-08-centre-community-hd.jpg',
        alt: 'GenBright and SVGS learners collaborating together',
      },
    ],
  },
]

export function getEventBySlug(slug: string): EventNewsItem | undefined {
  return EVENTS_NEWS_ITEMS.find((item) => item.slug === slug)
}

export function getEventPreview(description: string, maxChars = 138): string {
  if (description.length <= maxChars) return description
  const sliced = description.slice(0, maxChars)
  const lastSpace = sliced.lastIndexOf(' ')
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`
}
