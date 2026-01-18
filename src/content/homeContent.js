export const homeContent = {
  // Navigation sections
  navSections: [
    { id: 'hero', label: 'Home' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'welcome', label: 'About' },
    { id: 'mission', label: 'Mission' },
    { id: 'values', label: 'Values' },
    { id: 'beliefs', label: 'Beliefs' },
    { id: 'goals', label: 'Goals' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'safety', label: 'Safety' },
    { id: 'parents', label: 'Parents' },
    { id: 'cta', label: 'Contact' },
  ],

  // Hero Section
  hero: {
    title: 'Shams Aluloom School',
    subtitle: 'An inspiring learning environment in Al Mezaliah District, East Riyadh.',
    body: 'We provide a student-centered program that supports academic excellence, character development, and strong home-school partnership.',
    primaryCta: 'Explore Programs',
    secondaryCta: 'Admissions',
    trustChips: [
      { text: 'English Instruction', icon: 'Globe' },
      { text: 'Safe Environment', icon: 'Shield' },
      { text: 'Whole-Child Learning', icon: 'Heart' },
    ],
    image: '/images/hero-campus.jpg',
  },

  // Highlights Section
  highlights: {
    title: 'What makes Shams different',
    cards: [
      {
        title: 'Student-Centered Learning',
        description: 'Learning experiences designed around each child\'s needs and progress.',
        icon: 'Users',
      },
      {
        title: 'Culture of Achievement',
        description: 'High expectations with support, encouragement, and clear goals.',
        icon: 'Trophy',
      },
      {
        title: 'Partnership with Families',
        description: 'We believe education grows through active parent involvement.',
        icon: 'Home',
      },
      {
        title: 'Diversity & Teamwork',
        description: 'A respectful environment that values collaboration and community.',
        icon: 'UsersRound',
      },
    ],
  },

  // Welcome Section
  welcome: {
    title: 'About Shams Aluloom School',
    body: 'Shams Aluloom School opened in 2016 with 250 students and 15 staff members. The school was founded under the ownership of Mr. Ahmad Al-Maghrabi, and later moved to a strong focus on the American curriculum, taught in English.',
    images: [
      { src: '/images/campus-exterior.jpg', alt: 'Exterior view of Shams Aluloom School campus building' },
      { src: '/images/classroom-learning.jpg', alt: 'Students engaged in classroom learning activities' },
    ],
  },

  // Mission & Vision Section
  missionVision: {
    title: 'Vision & Mission',
    vision: '"To nurture life-long learners through a challenging learning environment."',
    mission: '"To educate students to develop the learning skills needed for the future and provide a challenging learning environment."',
    image: { src: '/images/students-learning.jpg', alt: 'Students actively learning together' },
    icon: 'QuoteIcon',
  },

  // Values Section
  values: {
    title: 'Our shared values',
    values: [
      { name: 'Respect', icon: 'HandHeart' },
      { name: 'Honesty', icon: 'CheckCircle' },
      { name: 'Responsibility', icon: 'ShieldCheck' },
      { name: 'Achievement', icon: 'Award' },
    ],
    supportingLine: 'Our values guide everyday school life—inside classrooms, on campus, and in the way we communicate and work together.',
  },

  // Beliefs Section
  beliefs: {
    title: 'What we believe about learning',
    bullets: [
      'Student-centered learning builds independence and confidence.',
      'A culture of achievement supports academic growth and personal development.',
      'A challenging learning environment develops the whole child.',
      'Partnership between school and home improves outcomes.',
      'Teamwork and collaboration strengthen leadership and responsibility.',
      'Diversity enriches the learning community.',
      'Continuous learning supports student and staff development.',
    ],
    image: { src: '/images/collaborative-classroom.jpg', alt: 'Students collaborating in classroom' },
  },

  // Goals Section
  goals: {
    title: 'Our strategic goals',
    cards: [
      {
        title: 'Technology Integration',
        description: 'purposeful technology use in teaching and learning.',
        icon: 'Laptop',
      },
      {
        title: 'Professional Growth',
        description: 'continuous development for staff and leadership.',
        icon: 'TrendingUp',
      },
      {
        title: 'Reinforced Core Skills',
        description: 'literacy, numeracy, and essential skills across grades.',
        icon: 'BookOpen',
      },
      {
        title: 'Motivating Environment',
        description: 'a supportive, challenging atmosphere for learning.',
        icon: 'Lightbulb',
      },
      {
        title: 'Creativity & Innovation',
        description: 'promote creativity through engaging learning experiences.',
        icon: 'Sparkles',
      },
      {
        title: 'Shared Responsibility',
        description: 'clarify roles and responsibilities among stakeholders.',
        icon: 'UsersRound',
      },
    ],
    image: { src: '/images/ict-learning.jpg', alt: 'Students using technology in classroom' },
  },

  // Curriculum Section
  curriculum: {
    title: 'Curriculum at a glance',
    body: 'The curriculum includes key learning areas such as English, Math, Science, Physical Education, Society & Environment, ICT, and Arts. French receives special emphasis, and specialist teachers support learning through programs such as Performing Arts, ICT, PE, Art & Craft, ESL, Reading Recovery, and Perceptual-Motor development.',
    images: [
      { src: '/images/science-activity.jpg', alt: 'Students conducting science experiments' },
      { src: '/images/art-pe.jpg', alt: 'Students engaged in art and physical education activities' },
    ],
  },

  // Schedule Section
  schedule: {
    title: 'School day schedule',
    body: 'We maintain consistent routines to support learning and student wellbeing.',
    image: { src: '/images/morning-assembly.jpg', alt: 'Students gathering for morning assembly' },
    schedules: {
      general: [
        { time: '7:00–7:15', activity: 'Assembly' },
        { time: '7:15–8:30', activity: 'Period 1' },
        { time: '8:30–9:30', activity: 'Period 2' },
        { time: '9:30–10:00', activity: 'Break' },
        { time: '10:00–11:00', activity: 'Period 3' },
        { time: '11:00–12:00', activity: 'Period 4' },
        { time: '12:00–12:30', activity: 'Prayer Time' },
        { time: '12:30–1:30', activity: 'Period 5' },
        { time: '1:30', activity: 'Dismissal' },
      ],
      kindergarten: [
        { time: '7:15', activity: 'Assembly' },
        { time: '7:30–8:30', activity: 'Period 1' },
        { time: '8:30–9:30', activity: 'Period 2' },
        { time: '9:30–10:00', activity: 'Break' },
        { time: '10:00–11:00', activity: 'Period 3' },
        { time: '11:00–12:00', activity: 'Period 4' },
        { time: '12:00–12:30', activity: 'Prayer Time' },
        { time: '12:30–1:30', activity: 'Period 5' },
        { time: '1:30', activity: 'Dismissal' },
      ],
    },
  },

  // Safety Section
  safety: {
    title: 'Safe campus, clear procedures',
    body: 'Students are supervised throughout the day. The school emphasizes campus security, visitor procedures, and safe student handover at dismissal.',
    keyPoints: [
      'Campus is secured with ongoing safety procedures.',
      'Visitors report to the school office.',
      'Students are not released without approved pickup procedures.',
    ],
    image: { src: '/images/school-entrance.jpg', alt: 'School entrance with security measures' },
    icons: ['Shield', 'Lock', 'UserCheck'],
  },

  // Parents Section
  parents: {
    title: 'Strong home-school partnership',
    body: 'We value ongoing communication with families and believe parent involvement supports student success and wellbeing.',
    bullets: [
      'Parent participation strengthens learning.',
      'Clear communication channels support student progress.',
      'Shared responsibility improves outcomes.',
    ],
    image: { src: '/images/parent-teacher-meeting.jpg', alt: 'Parent teacher meeting in progress' },
  },

  // Final CTA Section
  finalCta: {
    title: 'Ready to join Shams Aluloom School?',
    body: 'Explore our programs and start the admissions process. We are happy to guide families step-by-step.',
    primaryCta: 'Apply for Admission',
    secondaryCta: 'Request Information',
    image: { src: '/images/happy-students.jpg', alt: 'Happy students smiling on campus' },
  },
};

export const seoContent = {
  title: 'Shams Aluloom School | Excellence in Education, East Riyadh',
  description: 'Shams Aluloom School in Al Mezaliah District, East Riyadh offers a student-centered American curriculum with English instruction, fostering academic excellence and character development.',
  canonical: 'https://shamsaluloomschool.com',
  ogImage: '/images/hero-campus.jpg',
  twitterImage: '/images/hero-campus.jpg',
};

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'School',
  name: 'Shams Aluloom School',
  description: 'Shams Aluloom School provides a student-centered program that supports academic excellence, character development, and strong home-school partnership in Al Mezaliah District, East Riyadh.',
  url: 'https://shamsaluloomschool.com',
  logo: 'https://shamsaluloomschool.com/logo.png',
  sameAs: [],
  address: 'Al Mezaliah District, East Riyadh, Saudi Arabia',
  areaServed: 'East Riyadh',
};
