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
  preview?: string
  description: string
  image: EventImage
  gallery: EventImage[]
}

export const EVENTS_NEWS_ITEMS: EventNewsItem[] = [
  {
    id: 21,
    slug: 'inauguration-ceremony',
    title: 'Inauguration Ceremony – GenBright World School, Mokila',
    date: '6 July 2026',
    category: 'Celebrations & Special Events',
    preview: 'GenBright World School celebrated the inauguration of its seven-acre Mokila campus on 6 July 2026 in the presence of Shri M. Venkaiah Naidu, founders, educators, learners and families.',
    description:
      'GenBright World School celebrated the inauguration of its seven-acre Mokila campus on 6 July 2026 in the presence of Shri M. Venkaiah Naidu, founders, educators, learners and families. From a ceremonial student band welcome and tree plantation to floral tributes, lamp lighting and plaque unveiling, the day marked a memorable beginning for our school community.',
    image: {
      src: '/images/gallery/campus/photo-21.jpg',
      alt: 'Floral tribute and ceremonial lamp lighting during the GenBright World School Inauguration Ceremony',
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-20.jpg',
        alt: 'Unveiling the GenBright World School inauguration plaque with dignitaries and founders',
      },
      {
        src: '/images/gallery/campus/photo-17.jpg',
        alt: 'Ceremonial tree plantation on the Mokila campus during inauguration day',
      },
      {
        src: '/images/gallery/campus/photo-22.jpg',
        alt: 'Founders, chief guests and student marching band on the inauguration stage',
      },
    ],
  },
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
        src: '/images/gallery/campus/photo-09.jpg',
        alt: 'Children drawing and exploring crafts together at the outdoor canopy table',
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
      src: '/images/scene-15-next-chapter-buses-hd.jpg',
      alt: 'GenBright World School buses ready for the Ramoji Film City educational excursion',
    },
    gallery: [
      {
        src: '/images/handson-students-courtyard.jpg',
        alt: 'GenBright learners preparing for collaborative field exploration',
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
        src: '/images/gallery/campus/photo-43.jpg',
        alt: 'Community members and learners sharing traditional cultural celebrations',
      },
      {
        src: '/images/gallery/campus/photo-39.jpg',
        alt: 'Learners enjoying nature-based harvesting and outdoor experiences together',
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
      src: '/images/gallery/campus/photo-60.jpg',
      alt: "Young Entrepreneurs' Market – Child proudly displaying handmade clay sculptures",
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-02.jpg',
        alt: 'Handmade clay figure crafted by a GenBright learner',
      },
      {
        src: '/images/gallery/summer-camp-07.jpg',
        alt: 'Children preparing homemade treats together for their market stall',
      },
      {
        src: '/images/gallery/summer-camp-16.jpg',
        alt: 'Young makers creating artwork and handmade items outdoors',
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
      src: '/images/gallery/summer-camp-05.jpg',
      alt: 'Halloween Celebration – Learners and mentors gathered in festive campus activities',
    },
    gallery: [
      {
        src: '/images/news-events/creative-movement.webp',
        alt: 'Festive indoor celebration games and activities',
      },
      {
        src: '/images/gallery/summer-camp-07.jpg',
        alt: 'Children sharing joyful table activities and treats together',
      },
      {
        src: '/images/gallery/campus/photo-62.jpg',
        alt: 'Learners celebrating together on campus',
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
      src: '/images/gallery/campus/photo-35.jpg',
      alt: 'Show and Tell – Student sharing stories at the GenBright microphone podium',
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-35.jpg',
        alt: 'Student speaking into the microphone at the GenBright podium',
      },
      {
        src: '/images/gallery/campus/photo-44.jpg',
        alt: 'Learners listening and sharing thoughts around the classroom table',
      },
      {
        src: '/images/gallery/campus/photo-45.jpg',
        alt: 'Child presenting a handmade creation and explaining its story to peers',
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
        src: '/images/gallery/campus/photo-50.jpg',
        alt: 'Learners and educators together during the outdoor heritage excursion',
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
      src: '/images/gallery/campus/photo-01.jpg',
      alt: 'Independence Day – Learners and educators with Indian national flags at GenBright',
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-54.jpg',
        alt: 'Learners and educators gathered on campus for the Independence Day celebration',
      },
      {
        src: '/images/gallery/campus/photo-50.jpg',
        alt: 'Children and families taking part in the patriotic Independence Day gathering',
      },
      {
        src: '/images/news-events/track-activity.webp',
        alt: 'Learners participating in outdoor march past',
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
      src: '/images/gallery/campus/photo-27.jpg',
      alt: 'Our First Parent-Teacher Meeting – Interactive Mathematics session with parents',
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-24.jpg',
        alt: 'Parents and educators collaborating in the classroom circle',
      },
      {
        src: '/images/gallery/campus/photo-29.jpg',
        alt: 'Joyful sports and movement activities on the campus track',
      },
      {
        src: '/images/gallery/campus/photo-51.jpg',
        alt: 'Families and learners sharing outdoor sports activities together',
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
      src: '/images/gallery/campus/photo-43.jpg',
      alt: 'Navratri – Families and community celebrating traditional festivities on campus',
    },
    gallery: [
      {
        src: '/images/news-events/music-practice.webp',
        alt: 'Classical music exploration with traditional Veena at GenBright',
      },
      {
        src: '/images/gallery/campus/photo-40.jpg',
        alt: 'Classical music and festival celebration moments at GenBright',
      },
      {
        src: '/images/news-events/creative-movement.webp',
        alt: 'Vibrant dance and joyful movement',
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
      src: '/images/gallery/campus/photo-55.jpg',
      alt: 'Medical Camp – Doctor interacting calmly with child and parent at GenBright World School',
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
      alt: "Traditional Day – Learners and educators celebrating India's cultural diversity on campus",
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-28.jpg',
        alt: 'Learners and educators dressed in colourful traditional attire on campus',
      },
      {
        src: '/images/gallery/campus/photo-40.jpg',
        alt: 'Exploring traditional Indian music and heritage together',
      },
      {
        src: '/images/gallery/campus/photo-43.jpg',
        alt: 'Learners and families celebrating cultural traditions together',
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
        src: '/images/gallery/campus/photo-31.jpg',
        alt: 'Learners colouring and decorating map and craft projects at classroom tables',
      },
      {
        src: '/images/gallery/campus/photo-53.jpg',
        alt: 'Mentor guiding creative geography and writing work in the classroom',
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
      src: '/images/gallery/campus/photo-44.jpg',
      alt: "Teachers' Day – Learners leading and sharing classroom dialogue",
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-53.jpg',
        alt: 'Guiding and mentoring peers in classroom activities',
      },
      {
        src: '/images/gallery/campus/photo-52.jpg',
        alt: 'GenBright mentors collaborating and preparing reflections together',
      },
      {
        src: '/images/scene-12-community-educators-hd.jpg',
        alt: 'Celebrating GenBright mentors and educators',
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
      src: '/images/gallery/campus/photo-61.jpg',
      alt: 'Messy Fun Day – Joyful learners gathered at the GenBright Messy Fun Day backdrop',
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-23.jpg',
        alt: 'Children laughing and playing together after outdoor messy fun challenges',
      },
      {
        src: '/images/gallery/campus/photo-62.jpg',
        alt: 'Group celebration at GenBright World School Messy Fun Day',
      },
      {
        src: '/images/gallery/campus/photo-48.jpg',
        alt: 'Hands-on outdoor sensory water and mud play',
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
      src: '/images/gallery/campus/photo-25.jpg',
      alt: 'Second Parent-Teacher Meeting – Parents and mentors in a reflective discussion circle',
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-26.jpg',
        alt: 'Parents sharing perspectives in an open circle with GenBright mentors',
      },
      {
        src: '/images/gallery/campus/photo-34.jpg',
        alt: 'Round-table discussions between parents and educators',
      },
      {
        src: '/images/community-mentors-collaboration.jpg',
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
      src: '/images/scene-06-circle-assembly-hd.jpg',
      alt: 'Peace Circle – Learners and mentors seated together sharing perspectives outdoors',
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-44.jpg',
        alt: 'Active discussion and mindful listening in the circle',
      },
      {
        src: '/images/educator-journey-collab.jpg',
        alt: 'Thoughtful dialogue where every perspective is valued',
      },
      {
        src: '/images/scene-08-centre-mixed-age-hd.jpg',
        alt: 'Mixed-age learners collaborating calmly in shared campus spaces',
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
      src: '/images/gallery/campus/photo-32.jpg',
      alt: 'Dancing Day – Learners dancing together with joy in the studio',
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-33.jpg',
        alt: 'Rhythmic group dance and movement led by GenBright students',
      },
      {
        src: '/images/gallery/summer-camp-19.jpg',
        alt: 'Learners dancing together in a joyful circle on campus',
      },
      {
        src: '/images/gallery/summer-camp-20.jpg',
        alt: 'Expressive movement and collaborative celebration with mentors',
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
      src: '/images/gallery/campus/photo-48.jpg',
      alt: 'Gandipet Lake & Park – Learners exploring shallow water and wetland ecology firsthand',
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-37.jpg',
        alt: 'Hands-on observation of leaves, soil and plant ecosystems',
      },
      {
        src: '/images/gallery/campus/photo-41.jpg',
        alt: 'Guided outdoor exploration walk connecting nature and science',
      },
      {
        src: '/images/scene-14-archives-nature-pavilion-hd.jpg',
        alt: 'Campus nature pavilion surrounded by greenery',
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
      src: '/images/gallery/campus/photo-02.jpg',
      alt: "Little Makers' Flea Market – Child displaying handmade clay creation outdoors",
    },
    gallery: [
      {
        src: '/images/gallery/campus/photo-60.jpg',
        alt: 'Handcrafted clay figures created and displayed by students',
      },
      {
        src: '/images/gallery/summer-camp-16.jpg',
        alt: 'Young makers painting artwork for their stalls outdoors',
      },
      {
        src: '/images/gallery/summer-camp-07.jpg',
        alt: 'Homemade treats and creative stalls crafted by learners',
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
