import { BRAND_INFO, type ExplorePath } from './storyScenes'

export function schoolEmail(subject: string, body?: string) {
  return `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`
}

type PageLink = { label: string; href: string }
type Photo = { src: string; alt: string }
type Topic = { title: string; copy: string; photo?: Photo; link?: PageLink }

type ExplorePageContent = {
  title: string
  accent: string
  intro: string
  photo: Photo
  primary: PageLink
  secondary: PageLink
  sectionTitle?: string
  topics?: Topic[]
}

export const WEEKEND_CLUBS = [
  {
    title: 'Move – Sports Club',
    heading: 'Build Skills for Active Living',
    copy: 'Through play and practice, children build strength, confidence and teamwork.',
    activities: ['Football', 'Basketball', 'Pickleball', 'Skating', 'Archery', 'Swimming'],
    photo: { src: 'scene-08-centre-swimming.jpg', alt: 'Two swimmers practising in a pool' },
    activityPhotos: [
      { label: 'Swimming', src: 'scene-08-centre-swimming.jpg', alt: 'Two learners practising in the pool' },
      { label: 'Football', src: 'scene-09-motion-football-hd.jpg', alt: 'Learners playing football on the field' },
      { label: 'Pickleball', src: 'scene-03-learner-pickleball-hd.jpg', alt: 'A learner playing pickleball' },
    ],
  },
  {
    title: 'Create Club',
    heading: 'Explore, Create and Express',
    copy: 'Children experiment with new ideas, express themselves and build practical skills.',
    activities: ['Dance', 'Music', 'Musical Instruments', 'Pottery', 'Art', 'Baking', 'Coding', 'Robotics', 'Farming'],
    photo: { src: 'scene-03-learner-guitar-hd.jpg', alt: 'A learner practising guitar' },
    activityPhotos: [
      { label: 'Musical Instruments', src: 'scene-03-learner-guitar-hd.jpg', alt: 'A learner practising guitar' },
      { label: 'Art', src: 'scene-08-centre-art-hd.jpg', alt: 'A learner working on a craft project' },
      { label: 'Farming', src: 'news-events/garden-learning.webp', alt: 'Learners taking part in a garden activity' },
    ],
  },
]

export const EXPLORE_PAGES: Record<ExplorePath, ExplorePageContent> = {
  '/campus': {
    title: 'Seven acres.',
    accent: 'Endless possibilities to discover.',
    intro: 'At GenBright World School in Mokila, Hyderabad, our seven-acre campus brings together academic learning, nature, creativity, movement and real-world experiences. There is room to run, build, get muddy and find a quiet corner to think.',
    photo: { src: 'scene-10-campus-field-hd.jpg', alt: 'Children on the playing field in front of GenBright World School' },
    primary: { label: 'Explore campus experiences', href: '#campus-experiences' },
    secondary: { label: 'Plan a campus visit', href: '/contact#visit-enquiry' },
    sectionTitle: 'One campus. Many ways to learn.',
    topics: [
      { title: 'The Farm', copy: 'At Farm Eco-Habitat, children explore plants, soil, water and food systems through observation and practical experiences.', photo: { src: 'gallery-motion-nature.jpg', alt: 'A group of children and adults on a path beside cultivated fields' } },
      { title: 'The Makers Space', copy: 'Through Frame, children sketch, build, test and rethink their designs as they connect mathematics, science and creativity.', photo: { src: 'scene-08-centre-making-hd.jpg', alt: 'A mentor and learners working with materials at a studio table' } },
      { title: 'Learning studios', copy: 'Cambridge academic foundations grow through focused teaching, independent practice, conversation and hands-on inquiry.', photo: { src: 'handson-classroom-desks.jpg', alt: 'Children concentrating on work at their classroom desks' } },
      { title: 'Sports and movement', copy: 'Through Fit, children practise coordination, teamwork and resilience while finding ways to enjoy being active.', photo: { src: 'scene-08-centre-cricket.jpg', alt: 'Children using the outdoor practice nets' } },
      { title: 'Creative spaces', copy: 'Flow gives children ways to express ideas through colour, movement, rhythm and materials.', photo: { src: 'scene-08-centre-art-hd.jpg', alt: 'A student building a flower scene from craft materials' } },
      { title: 'Technology and AI', copy: 'Form AI in Learning introduces age-appropriate digital experiences and encourages children to question what tools produce and use them thoughtfully.', photo: { src: 'scene-08-centre-ai-hd.jpg', alt: 'Students seated at computers in a sunlit learning space' } },
      { title: 'Places to pause', copy: 'Quiet reading, reflection and time to notice their feelings help children regain calm. Pause sits alongside Think, Feel and Move.', photo: { src: 'scene-14-archives-nature-pavilion-hd.jpg', alt: 'A garden path leading to a shaded pavilion' } },
      { title: 'Beyond the campus gates', copy: 'Field experiences connect classroom learning with the wider world through observation, questions and reflection.', photo: { src: 'gbws-campus-building.jpg', alt: 'GenBright World School building viewed from the courtyard' } },
    ],
  },
  '/weekend-club': {
    title: 'Where will curiosity',
    accent: 'take your child next?',
    intro: 'What if weekends could be filled with movement, imagination, friendship and the joy of trying something new? Children can explore sports and creative activities while building confidence through practice.',
    photo: { src: 'scene-06-outdoor-craft-hd.jpg', alt: 'Children playing on the outdoor sports court' },
    primary: { label: 'Explore activities', href: '#weekend-activities' },
    secondary: { label: 'Register interest', href: schoolEmail('GenBright Weekend Club registration interest') },
    sectionTitle: 'Find something they’ll look forward to',
    topics: WEEKEND_CLUBS,
  },
  '/media': {
    title: 'There is always',
    accent: 'something growing.',
    intro: 'Every celebration, field experience, project and milestone adds a chapter to our story. Follow the questions children are asking, the things they are making and the ways our community is growing together.',
    photo: { src: 'scene-06-circle-assembly-hd.jpg', alt: 'Children and educators gathered in a circle outdoors' },
    primary: { label: 'See the latest stories', href: '#latest-news' },
    secondary: { label: 'Bright Times', href: '#bright-times' },
  },
  '/little-circle': {
    title: 'A community',
    accent: 'that learns together.',
    intro: 'Your child’s learning does not begin or end at the school gate. GenBright Little Circle connects preschool leaders, early childhood educators and families through shared experiences, professional engagement and thoughtful transitions.',
    photo: { src: 'scene-08-centre-mixed-age-hd.jpg', alt: 'Children and an educator gathered around low tables in an early learning classroom' },
    primary: { label: 'Join Little Circle', href: schoolEmail('Join GenBright Little Circle') },
    secondary: { label: 'Explore partnerships', href: '#partnerships' },
    sectionTitle: 'Partnerships beyond school',
    topics: [
      { title: 'Community partnerships', copy: 'We welcome conversations with artists, scientists, farmers, entrepreneurs, higher education institutions, NGOs and industry partners.', photo: { src: 'scene-12-community-partners-hd.jpg', alt: 'GenBright educators and students collaborating outdoors on campus' }, link: { label: 'Propose a partnership', href: schoolEmail('GenBright partnership proposal') } },
      { title: 'Volunteer', copy: 'Share a skill or perspective that helps children connect what they learn to the world around them.', photo: { src: 'scene-13-educator-guidance-hd.jpg', alt: 'An adult and student working together on a hands-on activity outdoors' }, link: { label: 'Ask about volunteering', href: schoolEmail('Volunteering with GenBright') } },
    ],
  },
  '/careers': {
    title: 'Grow while helping',
    accent: 'children grow.',
    intro: 'We seek thoughtful educators and professionals who remain curious, reflective and committed to learning themselves. Collaboration, professional development and care shape the experience children receive every day.',
    photo: { src: 'scene-13-educator-mentoring-hd.jpg', alt: 'An educator working with students around an outdoor table' },
    primary: { label: 'Explore opportunities', href: '#career-opportunities' },
    secondary: { label: 'Submit your profile', href: schoolEmail('GenBright careers profile', 'Hello GenBright,\n\nI am interested in joining your team. My area of interest is:\n\nI have attached my profile for your consideration.') },
    sectionTitle: 'Find your place at GenBright',
    topics: [
      { title: 'Open roles', copy: 'Speak with the school team about current teaching and professional opportunities.', photo: { src: 'community-mentors-collaboration.jpg', alt: 'Mentors and learners working on a shared activity' }, link: { label: 'Ask about current roles', href: schoolEmail('Current roles at GenBright') } },
      { title: 'Professional growth', copy: 'Work alongside people who share ideas, reflect on what works and learn through everyday practice.', photo: { src: 'scene-13-educator-mentorship-hd.jpg', alt: 'An educator mentoring a learner' } },
      { title: 'Internships', copy: 'Tell us what you are studying, the experience you are looking for and when you are available.', photo: { src: 'educator-journey-collab.jpg', alt: 'Two educators collaborating at a table' }, link: { label: 'Enquire about internships', href: schoolEmail('GenBright internship enquiry') } },
    ],
  },
  '/contact': {
    title: 'Come experience',
    accent: 'GenBright.',
    intro: 'Some things are best understood by being here. Walk through our learning environments, meet our mentors, explore the campus and ask the questions that matter to your family.',
    photo: { src: 'scene-10-school-facade-hd.jpg', alt: 'Exterior of GenBright World School' },
    primary: { label: 'Book a campus visit', href: '#visit-enquiry' },
    secondary: { label: 'Begin an enquiry', href: schoolEmail('GenBright admissions enquiry') },
  },
}
