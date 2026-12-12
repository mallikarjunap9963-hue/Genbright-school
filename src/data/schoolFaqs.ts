export interface SchoolFaq {
  question: string
  answer: string
  keywords: string[]
}

export const SCHOOL_FAQS: SchoolFaq[] = [
  {
    question: 'What is GenBright’s approach to education?',
    answer: 'Our four pillars are Think, Feel, Move, and Pause. Alongside academic learning, children practise expressing their feelings, make time for movement, and reflect on what they experience. Our philosophy, “Look within. Look around. Look beyond.”, encourages children to understand themselves, connect with people and places, and imagine what they could do next.',
    keywords: ['approach to education', 'teaching philosophy', 'four pillars', 'think feel move pause'],
  },
  {
    question: 'Which curriculum does GenBright follow?',
    answer: 'Cambridge International is our formal academic curriculum. Classroom practice also draws on Montessori, Reggio Emilia, Waldorf, and experiential learning. Children use hands-on materials, investigate questions, and express ideas creatively.',
    keywords: ['curriculum', 'cambridge', 'montessori', 'reggio emilia', 'waldorf'],
  },
  {
    question: 'Which pathway is right for my child?',
    answer: 'Seed (ages 2–3) focuses on familiar routines, sensory play, and early language. Sprout (ages 4–5) builds independence, imagination, early literacy, and number sense. Sapling (Grades 1–3) develops academic foundations through inquiry. Bloom (Grades 4–5) deepens understanding through longer projects and teamwork. Flourish (Grades 6–8) develops independent thinking, research, and real-world application.',
    keywords: ['pathway', 'which grade', 'which class', 'seed sprout sapling', 'bloom flourish', 'age group'],
  },
  {
    question: 'What does a typical school day look like?',
    answer: 'Pre-Primary mixes circle time, stories, sensory play, outdoor exploration, and quiet activities. Primary combines focused reading, writing, and maths with movement, farm and STEM inquiry, and creative projects. Middle School combines a two-hour core learning session with practical work such as workshops, experiments, and projects.',
    keywords: ['typical school day', 'daily routine', 'day look like', 'classroom day'],
  },
  {
    question: 'How do hands-on projects connect to academics?',
    answer: 'Projects give learners a reason to use what they’re studying. Primary learners might compare growing conditions, measure plant growth, and write about what they observed. Middle School learners might test a prototype, explain the evidence behind a decision, and revise their design after feedback.',
    keywords: ['hands-on projects', 'project learning', 'experiential learning', 'academic projects'],
  },
  {
    question: 'How much of the Middle School core session is digital?',
    answer: 'The two-hour session has three 40-minute blocks. Each block pairs 20 minutes of adaptive digital learning through the GenBright Learning Intelligence Program (GLIP) with 20 minutes of real-time mentor learning. Learners and mentors use GenBright My Space to review work, discuss understanding, and choose a next step.',
    keywords: ['middle school digital', 'screen time', 'glip', 'core session'],
  },
  {
    question: 'What are the school hours?',
    answer: 'Seed: 9:00 a.m.–2:00 p.m. Sprout, Sapling, Bloom, and Flourish: 9:00 a.m.–3:00 p.m.',
    keywords: ['school hours', 'school timings', 'opening time', 'closing time', 'class time'],
  },
  {
    question: 'Can someone else pick up my child?',
    answer: 'Yes. Please register the adult with the school as an authorised pickup guardian before they collect your child.',
    keywords: ['pickup', 'pick up', 'authorised guardian', 'authorized guardian'],
  },
  {
    question: 'Should my child bring lunch and snacks?',
    answer: 'Families can opt into the school’s paid lunch and snack service or send lunch and snacks from home. If your child has an allergy or dietary need, discuss it with the school before choosing a meal arrangement.',
    keywords: ['lunch', 'snacks', 'food', 'meal', 'allergy', 'dietary'],
  },
  {
    question: 'What does my child need for the first day?',
    answer: 'Ask the school office for the first-day checklist for your child’s pathway.',
    keywords: ['first day', 'first-day checklist', 'what to bring'],
  },
  {
    question: 'Does my child need to be toilet-trained?',
    answer: 'Children in Seed and Sprout can use diapers, and educators support toilet training through guided routines. Children in Sapling, Bloom, and Flourish are expected to be toilet-trained.',
    keywords: ['toilet-trained', 'toilet trained', 'diapers', 'potty'],
  },
  {
    question: 'What if my child cries at drop-off or takes time to settle?',
    answer: 'In the early years, familiar greetings and routines help children get to know their educators and classroom. Tell the team what comforts your child and what makes goodbyes easier. You can ask how the first few days will work and when to expect an update.',
    keywords: ['drop-off', 'drop off', 'separation anxiety', 'settle in', 'cries'],
  },
  {
    question: 'Is school transport available?',
    answer: 'Yes. Share your locality with admissions to check route coverage, pickup and drop-off points, timings, and charges.',
    keywords: ['transport', 'school bus', 'bus route', 'pickup points'],
  },
  {
    question: 'How much homework will my child have?',
    answer: 'We call home learning Home Fun. It follows what children are learning that week and often involves a project, experiment, or observation. Seed through Bloom usually receive Home Fun on Fridays. Flourish learners may have one core learning task each school day.',
    keywords: ['homework', 'home fun', 'home learning'],
  },
  {
    question: 'Does my child need their own laptop?',
    answer: 'Flourish learners need a personal laptop for Middle School. Seed, Sprout, Sapling, and Bloom do not require one.',
    keywords: ['laptop', 'computer', 'device', 'bring a laptop'],
  },
  {
    question: 'What languages will my child learn?',
    answer: 'English is the medium of instruction. Telugu is taught in line with state requirements. Hindi, Spanish, and French are additional language options, and digital tools can support language learning.',
    keywords: ['languages', 'language options', 'telugu', 'hindi', 'spanish', 'french'],
  },
  {
    question: 'When do children start reading and writing?',
    answer: 'The timing depends on each child’s stage. We build language through listening and speaking first, followed by reading and writing. Stories, songs, conversations, and play help children build the language they need for the next step.',
    keywords: ['reading and writing', 'learn to read', 'literacy', 'writing age'],
  },
  {
    question: 'How can I see my child’s work and learning records?',
    answer: 'Middle School learners use GenBright My Space. Families in other pathways use the school’s learning management system. The school shares access details near the beginning of the academic year.',
    keywords: ['learning records', 'see my child work', 'my space', 'learning management system', 'portfolio'],
  },
  {
    question: 'How can I support learning at home?',
    answer: 'Sit with your child while they work on a project, experiment, or observation. Ask what they’re trying, what they noticed, or what they’d like to try next. Give them time to explain their thinking and make their own choices.',
    keywords: ['support learning at home', 'help my child learn', 'learning at home'],
  },
  {
    question: 'How are children assessed? Will there be tests or report cards?',
    answer: 'Daily diagnostic assessment helps mentors see what children understand and where they need help. Ipsative assessment helps learners compare their current work with their own earlier work and notice progress over time. An annual assessment gives a broader picture, with feedback on what the child knows and what they need to learn next.',
    keywords: ['assessment', 'tests', 'report cards', 'exams', 'how assessed'],
  },
  {
    question: 'How will I know my child is making progress?',
    answer: 'Mentors use classroom work, projects, observation, assessment, and conversations to see what a child can explain or do. A drawing, a written explanation, or two versions of a model can show how their thinking has changed. GenBright My Space also helps Middle School learners and mentors review progress by concept.',
    keywords: ['progress', 'child improving', 'track learning', 'learning progress'],
  },
  {
    question: 'What are Individual Learner Goals (ILG)?',
    answer: 'An ILG gives a learner a specific next step and a way to review progress. Learning Mastery covers school skills and study habits. Confident Growth covers skills such as speaking, listening, and teamwork. Passion Projects gives learners room to explore interests such as photography, gardening, or building a model.',
    keywords: ['individual learner goals', 'ilg', 'passion projects', 'learning mastery'],
  },
  {
    question: 'What if my child is ahead in one subject and needs help in another?',
    answer: 'Through ILG, mentors identify what a learner is ready to take on and where more practice would help. A child might work on a more challenging maths problem while building confidence in writing.',
    keywords: ['ahead in one subject', 'needs help in a subject', 'different learning levels', 'challenge and support'],
  },
  {
    question: 'What if my child needs extra support with learning or participation?',
    answer: 'The team identifies your child’s current stage, strengths, and areas where support could help. We discuss the findings and proposed support with you and seek your consent before putting additional support in place.',
    keywords: ['extra support', 'learning support', 'special needs', 'participation support'],
  },
  {
    question: 'Do all children have to speak in front of the class?',
    answer: 'We encourage children to begin by sharing work or ideas they feel confident about. A child might explain a familiar project to a small group before presenting to a larger audience. Speaking, listening, and presenting are part of developing confidence, collaboration, and a leadership mindset.',
    keywords: ['speak in front', 'public speaking', 'presentations', 'shy child'],
  },
  {
    question: 'How does GenBright support emotional and social development?',
    answer: 'Children practise naming feelings, asking for help, listening, and working through disagreements. Stories and role-play give younger children language they can use. Group projects help older learners share responsibility and respond to feedback. The GenBright Cell is part of the school’s wellbeing support.',
    keywords: ['emotional development', 'social development', 'wellbeing', 'genbright cell'],
  },
  {
    question: 'How does the school respond to bullying or repeated exclusion?',
    answer: 'The school speaks with those involved to understand what happened and agree on next steps, with support from the GenBright Cell. If your child tells you about a concern, email their mentor or call the school office if it is urgent.',
    keywords: ['bullying', 'repeated exclusion', 'school conflict', 'being left out'],
  },
  {
    question: 'What happens if my child feels unwell or gets hurt at school?',
    answer: 'The school handles minor injuries and informs parents or guardians promptly in urgent situations. If your child becomes unwell and needs to go home, the school office will call to arrange pickup.',
    keywords: ['unwell', 'gets hurt', 'injury', 'sick at school', 'medical emergency'],
  },
  {
    question: 'How do I contact my child’s mentor or the school?',
    answer: 'Email the relevant mentor for learning questions and day-to-day concerns. Call the school office if you need an immediate response.',
    keywords: ['contact mentor', 'email mentor', 'school office', 'contact the school'],
  },
  {
    question: 'How are children supervised on trips and during outdoor activities?',
    answer: 'Mentors and safety officers supervise children on field trips and during outdoor activities.',
    keywords: ['supervised on trips', 'field trips', 'outdoor safety', 'safety officers'],
  },
  {
    question: 'Does my child need to know how to swim before joining?',
    answer: 'Beginners are welcome in the swimming confidence programme, where children build comfort in the water as they learn.',
    keywords: ['swim', 'swimming', 'swimming confidence', 'learn to swim'],
  },
  {
    question: 'Are clubs, trips, and activities included in the fees?',
    answer: 'Most day clubs in Hyderabad and most local tours are included. Trips outside Hyderabad or out of state, when offered, carry an additional charge.',
    keywords: ['clubs', 'trips', 'activities fees', 'included in fees', 'extra charge'],
  },
  {
    question: 'Which grades are listed for 2027–28 admissions?',
    answer: 'The 2027–28 prospectus lists Nursery to Grade 8. Contact admissions for current availability and eligibility for your child’s age and grade.',
    keywords: ['grades open', 'grades available', '2027 admissions', 'nursery to grade 8', 'admission grade'],
  },
  {
    question: 'Is there an entrance test or assessment before admission?',
    answer: 'GenBright does not use an entrance test for admission. We may assess your child to understand their current learning and how to support them. If your child has significant support needs, we discuss what they need and whether the school can provide that level of support.',
    keywords: ['entrance test', 'admission test', 'assessment before admission', 'entrance exam'],
  },
  {
    question: 'Can my child join mid-year or transfer from another school?',
    answer: 'Yes. Mid-year entry depends on your child’s stage of learning. Earlier pathways generally consider admissions throughout the year. Bloom and Flourish consider mid-year entry case by case. Share your child’s current curriculum, grade, and learning experience with admissions.',
    keywords: ['mid-year', 'mid year admission', 'transfer school', 'join during the year'],
  },
  {
    question: 'Can we visit the campus or see a class in progress?',
    answer: 'Contact admissions to arrange a visit to our Mokila campus. Families can observe an active class from the corridor. Visits inside classrooms take place outside active learning sessions.',
    keywords: ['campus visit', 'book a visit', 'see a class', 'school tour', 'visit campus'],
  },
  {
    question: 'What is the teacher-to-student ratio?',
    answer: 'Primary has one teacher for every nine students. Middle School and above have one teacher for every 20 students. Ask the school for the arrangements in Seed and Sprout.',
    keywords: ['teacher to student ratio', 'class size', 'students per teacher', 'student teacher ratio'],
  },
  {
    question: 'Can siblings join different pathways? Is there a sibling discount?',
    answer: 'Yes. Siblings can join different pathways in the same academic year, and GenBright offers a sibling discount. Ask the school office for details.',
    keywords: ['siblings', 'sibling discount', 'brother and sister', 'different pathways'],
  },
  {
    question: 'Where can I find the fees and application requirements?',
    answer: 'Contact admissions for the current fee schedule, payment dates, required documents, and application steps. Before payment, the school confirms enrolment for the full academic year. Fees are non-refundable once paid.',
    keywords: ['fees', 'fee schedule', 'application requirements', 'documents', 'payment dates', 'tuition', 'school cost'],
  },
  {
    question: 'When will we receive the school calendar?',
    answer: 'The school usually releases the calendar within 10 days of reopening.',
    keywords: ['school calendar', 'academic calendar', 'calendar release'],
  },
  {
    question: 'What happens if my child misses school for a few days?',
    answer: 'Please request planned leave in advance. For emergency leave, email the school as soon as possible. Mentors help learners catch up on missed work and may arrange extra time after school if needed.',
    keywords: ['misses school', 'absence', 'planned leave', 'emergency leave'],
  },
  {
    question: 'How do I contact admissions?',
    answer: 'Call +91 988 433 5050 or email admissions@genbright.in to ask about enrolment or arrange a visit.',
    keywords: ['contact admissions', 'admissions phone', 'admissions email', 'phone number', 'call the school'],
  },
  {
    question: 'Is there time for sports, outdoor learning, and quiet?',
    answer: 'Movement and outdoor learning are part of the school day. Children may take part in sports, outdoor play, or farm and garden investigations. Downtime gives them space to read, rest, or reflect quietly.',
    keywords: ['sports', 'outdoor learning', 'quiet time', 'outdoor play', 'downtime'],
  },
  {
    question: 'How are school photos and digital records handled?',
    answer: 'Ask the school office who can access your child’s portfolio or learning records and how consent works for photos used on the website or social channels. You can share your preferences when you enrol.',
    keywords: ['school photos', 'photo consent', 'digital records', 'privacy', 'photos online'],
  },
  {
    question: 'Where is GenBright World School?',
    answer: 'GenBright World School is at 5-159, Donthanpalle, Mokila, Rangareddy District, Hyderabad 501203.',
    keywords: ['where is the campus', 'school address', 'location', 'directions', 'where is genbright'],
  },
]
