export const newsGroups = [
  { id: 'learning-and-exploration', title: 'Learning & Exploration', titleBase: 'Learning &', titleAccent: 'Exploration' },
  { id: 'celebrations-and-events', title: 'Celebrations & Special Events', titleBase: 'Celebrations &', titleAccent: 'Special Events' },
  { id: 'community-and-connections', title: 'Community & Connections', titleBase: 'Community &', titleAccent: 'Connections' },
] as const

type NewsGroupId = typeof newsGroups[number]['id']

interface NewsStory {
  photo: { src: string; alt: string }
  id: string
  group: NewsGroupId
  title: string
  subtitle: string
  summary: string
  date?: { value: string; label: string }
}

export const featuredNewsStory = {
  id: 'young-entrepreneurs-market',
  group: 'celebrations-and-events',
  title: 'Young Entrepreneurs’ Market',
  subtitle: 'Little minds, big ideas',
  date: { value: '2026-11-14', label: '14 November 2026' },
  photo: { src: '/images/scene-08-centre-making-hd.jpg', alt: 'GenBright students working together in the Makers Space' },
  summary: 'At our first Young Entrepreneurs’ Market, children ran stalls selling handmade creations, artwork, pottery and treats. They priced their products, handled money and spoke with customers, getting a firsthand taste of running a business.',
} satisfies NewsStory

export const newsStories: NewsStory[] = [
  {
    id: 'summer-camp', group: 'learning-and-exploration', title: 'Summer Camp 2026', subtitle: 'A summer of discovery',
    date: { value: '2026-04', label: 'April to May 2026' },
    photo: { src: '/images/scene-02-happy-craft-hd.jpg', alt: 'GenBright learners creating art and crafts during summer camp' },
    summary: 'Learners tried art, drama, calligraphy, writing and hands-on activities with money. The camp gave them room to explore their creativity and discover new interests.',
  },
  {
    id: 'ramoji-film-city', group: 'learning-and-exploration', title: 'Ramoji Film City', subtitle: 'Learning beyond the classroom',
    photo: { src: '/images/news-events/stage-gathering.webp', alt: 'GenBright learners gathering onstage during a storytelling excursion' },
    summary: 'GenBright learners joined children from SVGS, Chennai, on a trip to Ramoji Film City. Exploring film sets and seeing how cinema works brought storytelling to life and gave the children a chance to build friendships.',
  },
  {
    id: 'bansilalpet-stepwell', group: 'learning-and-exploration', title: 'Bansilalpet Stepwell', subtitle: 'Exploring history on a field trip',
    photo: { src: '/images/news-events/field-group.webp', alt: 'GenBright students and educators on an outdoor heritage field trip' },
    summary: 'At the historic stepwell, learners studied the architecture, traditional ways of conserving water and the engineering behind its construction. The visit connected history and science to a place they could explore firsthand.',
  },
  {
    id: 'india-map-project', group: 'learning-and-exploration', title: 'India Map Project', subtitle: 'Discovering the diversity of India',
    photo: { src: '/images/scene-09-motion-montessori-map-hd.jpg', alt: 'GenBright learners exploring geography with a hands-on map project' },
    summary: 'Children explored India’s mountains, rivers, lakes and oceans through a hands-on map project. Colouring and decorating the map gave them a way to learn about the country’s geography.',
  },
  {
    id: 'gandipet-lake', group: 'learning-and-exploration', title: 'Gandipet Lake & Park', subtitle: 'Exploring the world of water',
    photo: { src: '/images/scene-14-archives-nature-pavilion-hd.jpg', alt: 'GenBright nature and environmental exploration outdoors' },
    summary: 'As part of the Academic Calendar theme on water and water bodies, learners visited Gandipet Lake and observed its ecosystem. They explored how much water the lake can store and why it matters to the surrounding environment.',
  },
  {
    id: 'halloween', group: 'celebrations-and-events', title: 'Halloween Celebration', subtitle: 'Spooky fun and creative play',
    photo: { src: '/images/news-events/outdoor-activity.webp', alt: 'Children taking part in an activity at outdoor tables' },
    summary: 'Children carved pumpkins, played mummy-themed games, watched a spooky film and went trick-or-treating together.',
  },
  {
    id: 'independence-day', group: 'celebrations-and-events', title: 'Independence Day', subtitle: 'Celebrating freedom and courage',
    photo: { src: '/images/news-events/school-gathering.webp', alt: 'Students and adults gathered outside the school' },
    summary: 'A march past, patriotic songs and role plays about freedom fighters gave learners ways to reflect on freedom, courage and responsibility.',
  },
  {
    id: 'navratri', group: 'celebrations-and-events', title: 'Navratri Dandiya Night', subtitle: 'Music, dance and togetherness',
    photo: { src: '/images/news-events/music-practice.webp', alt: 'A learner sitting with traditional musical instruments' },
    summary: 'Children, parents, teachers and neighbours came together for an evening of bhajans, music and dancing to celebrate Navratri.',
  },
  {
    id: 'traditional-day', group: 'celebrations-and-events', title: 'Traditional Day', subtitle: 'Celebrating India’s cultural diversity',
    photo: { src: '/images/news-events/school-community.webp', alt: 'Children and adults in colourful clothing posing together on campus' },
    summary: 'Learners dressed in and explored traditional attire from across India. The experience encouraged them to appreciate different cultural expressions and their own individuality.',
  },
  {
    id: 'teachers-day', group: 'celebrations-and-events', title: 'Teachers’ Day', subtitle: 'When learners became teachers',
    photo: { src: '/images/news-events/classroom-gathering.webp', alt: 'Families and educators gathered in a classroom' },
    summary: 'Children stepped into the role of their teachers and practised guiding, listening and leading. Taking charge of the classroom gave them a chance to experience the responsibilities that come with it.',
  },
  {
    id: 'dancing-day', group: 'celebrations-and-events', title: 'Dancing Day', subtitle: 'Learners lead the way',
    photo: { src: '/images/news-events/creative-movement.webp', alt: 'Children taking part in an indoor movement activity' },
    summary: 'For their first student-led event, learners chose songs, arranged playlists, coordinated with adults and took turns hosting as MCs. The dance event gave them practice in teamwork and leadership.',
  },
  {
    id: 'cultural-extravaganza', group: 'community-and-connections', title: 'Cultural Extravaganza', subtitle: 'Celebrating friendship',
    photo: { src: '/images/scene-06-circle-assembly-hd.jpg', alt: 'Learners celebrating together in a campus circle gathering' },
    summary: 'Learners from SVGS, Chennai, and GenBright shared a day of films, nature-based activities and interactive experiences. The visit made space for children from the two schools to learn together and get to know one another.',
  },
  {
    id: 'show-and-tell', group: 'community-and-connections', title: 'Show and Tell', subtitle: 'Every story matters',
    photo: { src: '/images/scene-03-learner-project-hd.jpg', alt: 'A GenBright learner proudly sharing a project with classmates' },
    summary: 'Children brought favourite objects, told the stories behind them and listened to their classmates. The activity helped them practise speaking with confidence and expressing their ideas.',
  },
  {
    id: 'first-parent-teacher-meeting', group: 'community-and-connections', title: 'Our First Parent-Teacher Meeting', subtitle: 'Learning together',
    photo: { src: '/images/scene-12-community-partners-hd.jpg', alt: 'Parents and educators collaborating together on campus' },
    summary: 'Families and educators explored how rewards and punishments can affect children’s learning and behaviour. Parents tried interactive science, maths and English activities to see the school’s approach in action, then joined in with sports.',
  },
  {
    id: 'medical-camp', group: 'community-and-connections', title: 'Medical Camp', subtitle: 'Building healthy habits through experience',
    photo: { src: '/images/scene-08-centre-wellbeing-hd.jpg', alt: 'Wellbeing and healthy habits activities at GenBright' },
    summary: 'Children became familiar with basic health check-ups at their own pace. Conversations with the doctor about nutrition and well-being helped them understand how to care for their health.',
  },
  {
    id: 'messy-fun-day', group: 'community-and-connections', title: 'Messy Fun Day', subtitle: 'Where play meets learning',
    photo: { src: '/images/scene-04-sandbox-inquiry-hd.jpg', alt: 'Children enjoying hands-on outdoor play and discovery' },
    summary: 'Learners introduced games and invited parents to take part. Playing through the challenges together gave families a firsthand look at how children learn through play.',
  },
  {
    id: 'second-parent-teacher-meeting', group: 'community-and-connections', title: 'Second Parent-Teacher Meeting', subtitle: 'From criticism to appreciation',
    photo: { src: '/images/scene-13-educator-mentoring-hd.jpg', alt: 'Educators and parents in reflective mentorship conversation' },
    summary: 'Parents and mentors explored how to move from criticism, control and comparison toward acknowledgement, appreciation and allowing children more independence. Activities and conversations helped families reflect on building more empathetic relationships.',
  },
  {
    id: 'peace-circle', group: 'community-and-connections', title: 'Peace Circle', subtitle: 'Every perspective matters',
    photo: { src: '/images/scene-08-centre-mixed-age-hd.jpg', alt: 'Learners sharing perspectives in a mixed-age reflection circle' },
    summary: 'As part of the Academic Calendar, learners shared what peace meant to them. Different perspectives sparked discussion, brainstorming and reflection, giving everyone a chance to contribute.',
  },
  {
    id: 'little-makers-flea-market', group: 'community-and-connections', title: 'Little Makers’ Flea Market', subtitle: 'Little ideas, big ventures',
    photo: { src: '/images/scene-08-centre-making-hd.jpg', alt: 'Young makers creating crafts and wares for the flea market' },
    summary: 'Learners from GenBright and SVGS ran stalls with handmade creations, artwork, pottery and homemade treats. Setting prices, taking payments and talking to customers gave them practical experience in entrepreneurship.',
  },
]
