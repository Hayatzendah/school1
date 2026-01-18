// Programs & Services Page Content

export const programsPage = {
  // SEO Metadata
  seo: {
    title: 'Programs & Services | Shams Al Uloom School',
    description: 'Explore our American-style curriculum, French emphasis, specialist programs, and student support services—designed to build strong literacy and numeracy foundations.',
    canonicalPath: '/programs',
    ogImage: '/images/programs/hero.jpg',
  },

  // Structured Data (JSON-LD)
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'School',
    name: 'Shams Al Uloom School',
    description: 'Shams Al Uloom School provides an American-style curriculum with strong emphasis on literacy, numeracy, and French language, supported by specialist programs and student support services.',
    url: 'https://shamsaluloomschool.com',
    address: 'Al Mezaliah District, East Riyadh, Saudi Arabia',
    areaServed: 'East Riyadh',
  },

  // Navigation Anchors
  anchors: [
    { id: 'programs-top', label: 'Top' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'early-years', label: 'Early Years' },
    { id: 'kg-english', label: 'KG English' },
    { id: 'ela', label: 'ELA' },
    { id: 'ela-scope', label: 'Scope & Sequence' },
    { id: 'science', label: 'Science' },
    { id: 'kg-science', label: 'KG Science' },
    { id: 'support', label: 'Support' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'cta', label: 'Contact' },
  ],

  // Hero Section
  hero: {
    id: 'programs-top',
    title: 'Programs & Services',
    subtitle: 'An American-style curriculum that builds strong literacy and numeracy—supported by specialist programs and modern learning strategies.',
    primaryCta: 'Explore Programs',
    primaryCtaTarget: 'curriculum',
    secondaryCta: 'Admissions',
    secondaryCtaLink: '/admissions',
    image: '/images/programs/hero.jpg',
    imageAlt: 'Students learning with a teacher in a bright classroom',
  },

  // Quick Highlights Section
  highlights: {
    id: 'highlights',
    title: 'What We Offer',
    cards: [
      {
        title: 'American-Style Curriculum',
        description: 'Comprehensive curriculum across key learning areas including English, Math, Science, and more.',
        icon: 'BookOpen',
      },
      {
        title: 'French Language',
        description: 'Special emphasis on French language learning helps students become confident multilingual communicators.',
        icon: 'Globe',
      },
      {
        title: 'Literacy & Numeracy',
        description: 'Strong focus on building foundational reading, writing, and mathematical skills from early years.',
        icon: 'PenTool',
      },
      {
        title: 'Inquiry & Digital Science',
        description: 'Hands-on science experiences with digital tools and virtual lab environments.',
        icon: 'FlaskConical',
      },
      {
        title: 'Specialist Teachers',
        description: 'Expert instruction in Performing Arts, ICT, PE, and Art & Craft.',
        icon: 'Users',
      },
      {
        title: 'Student Support',
        description: 'ESL, Reading Recovery, and Perceptual Motor programs for targeted student support.',
        icon: 'HeartHandshake',
      },
    ],
  },

  // Curriculum Overview Section
  curriculum: {
    id: 'curriculum',
    title: 'A Comprehensive Curriculum Across Key Learning Areas',
    body: [
      'Shams Al Uloom School delivers a quality, comprehensive curriculum across the key learning areas of English, Mathematics, Science, Physical Education, Studies of Society and Environment, ICT, and the Arts.',
      'French language is given special emphasis within the school curriculum, helping students grow confident in multilingual communication.',
    ],
    keyLearningAreas: [
      { name: 'English', icon: 'FileText' },
      { name: 'Mathematics', icon: 'Calculator' },
      { name: 'Science', icon: 'FlaskConical' },
      { name: 'Physical Education', icon: ' Trophy' },
      { name: 'Society & Environment', icon: 'Globe' },
      { name: 'ICT', icon: 'Laptop' },
      { name: 'The Arts', icon: 'Palette' },
    ],
    image: '/images/programs/curriculum.jpg',
    imageAlt: 'Notebook and learning materials on a desk',
  },

  // Early Years Section
  earlyYears: {
    id: 'early-years',
    title: 'Early Years (Kindergarten) — Foundations for Lifelong Learning',
    body: [
      'We nurture early communication, curiosity, and independence through age-appropriate learning experiences.',
      'Our early years environment supports listening, speaking, early reading readiness, and social-emotional development.',
    ],
    developmentCards: [
      {
        title: 'Language & Communication',
        description: 'Building vocabulary, listening skills, and early speaking confidence through interactive activities.',
        icon: 'MessageCircle',
      },
      {
        title: 'Early Numeracy & Problem-Solving',
        description: 'Introduction to numbers, patterns, shapes, and logical thinking through play-based learning.',
        icon: 'Puzzle',
      },
      {
        title: 'Social-Emotional & Physical',
        description: 'Developing confidence, independence, coordination, and positive relationships with others.',
        icon: 'Smile',
      },
    ],
    images: [
      { src: '/images/programs/early-years-1.jpg', alt: 'Young learners collaborating with blocks' },
      { src: '/images/programs/early-years-2.jpg', alt: 'Child practicing writing with guidance' },
    ],
  },

  // Kindergarten English Section
  kgEnglish: {
    id: 'kg-english',
    title: 'Kindergarten English (Wise Kids – KG2)',
    tabs: [
      {
        id: 'phonics',
        title: 'Phonics',
        content: 'Consonants and letter-sound correspondence; uppercase and lowercase letter recognition; beginning sounds.',
      },
      {
        id: 'short-vowels',
        title: 'Short Vowels',
        content: 'CVC (consonant-vowel-consonant) patterns; differentiating consonants from vowels; reading three-letter words with phonics support.',
      },
      {
        id: 'long-vowels',
        title: 'Long Vowels',
        content: 'Vowel teams and silent-e patterns; rhyming words; reading four-letter words with phonics support.',
      },
      {
        id: 'reading',
        title: 'Reading & Listening',
        content: 'Print concepts, phonological and phonemic awareness, vocabulary growth; blending sounds to read new words.',
      },
      {
        id: 'sight-words',
        title: 'Sight Words & Grammar',
        content: 'Frequently occurring words; foundational grammar including nouns, pronouns, verbs, prepositions, singular and plural forms, punctuation, and question-and-answer patterns.',
      },
    ],
    nurseryRhymesCallout: {
      title: 'Why Nursery Rhymes Matter',
      points: [
        { label: 'Language Development', description: 'Builds phonemic awareness and vocabulary' },
        { label: 'Physical Development', description: 'Strengthens mouth and tongue muscles' },
        { label: 'Cognitive Patterns', description: 'Develops sequencing and memory skills' },
        { label: 'Social-Emotional', description: 'Creates bonding through shared rhythm' },
      ],
    },
    images: [
      { src: '/images/programs/kg-english-phonics.jpg', alt: 'Phonics flashcards and letters' },
      { src: '/images/programs/kg-english-reading.jpg', alt: 'Child reading a picture book' },
      { src: '/images/programs/kg-english-writing.jpg', alt: 'Writing practice worksheet' },
    ],
  },

  // ELA Section
  ela: {
    id: 'ela',
    title: 'English Language Arts (Grades 1–3 and Beyond)',
    body: [
      'Our ELA program builds confident readers and writers through weekly "Big Ideas" that integrate vocabulary, reading topics, and writing prompts.',
      'Students learn to break down stories into plot, characters, and main ideas, and differentiate fiction from nonfiction.',
      'As students progress, they strengthen decoding and comprehension (e.g., two-syllable words, prefixes/suffixes), improve oral reading accuracy, and respond using evidence from the text.',
    ],
    skillsList: [
      'Identify main ideas and supporting details',
      'Analyze story elements (plot, characters, setting)',
      'Distinguish between fiction and nonfiction texts',
      'Apply phonics to decode multisyllabic words',
      'Use text evidence to support comprehension',
      'Write clearly for different purposes and audiences',
    ],
    images: [
      { src: '/images/programs/ela-1.jpg', alt: 'Students reading together in a small group' },
      { src: '/images/programs/ela-2.jpg', alt: 'Student writing in a workbook' },
    ],
  },

  // ELA Scope & Sequence Section
  elaScope: {
    id: 'ela-scope',
    title: 'Skills Progression (Common Core Aligned)',
    body: 'We develop reading skills across Key Ideas & Details, Craft & Structure, and Integration of Knowledge and Ideas.',
    columns: [
      {
        title: 'Key Ideas & Details',
        skills: [
          'Infer using details and examples',
          'Determine main ideas and themes',
          'Summarize key information',
          'Analyze character development',
        ],
      },
      {
        title: 'Craft & Structure',
        skills: [
          'Determine word meanings',
          'Understand text structure',
          'Identify author\'s purpose',
          'Analyze point of view',
        ],
      },
      {
        title: 'Integration of Knowledge',
        skills: [
          'Use visuals alongside text',
          'Compare and contrast texts',
          'Evaluate arguments and claims',
          'Synthesize information from sources',
        ],
      },
    ],
    image: '/images/programs/ela-scope.jpg',
    imageAlt: 'Open book with highlighted text',
  },

  // Science Section
  science: {
    id: 'science',
    title: 'Science That Feels Personal, Hands-On, and Digital',
    body: [
      'Inspire Science is organized through three learning pathways: Reading, Inquiry, and Digital.',
      'Students engage with hands-on labs and activities, frequent point-of-use assessments, and online tools—including virtual lab environments—to record observations and data.',
      'Digital access supports interactive learning, homework submission, and progress tracking.',
    ],
    practices: [
      { name: 'Asking Questions', icon: 'HelpCircle' },
      { name: 'Modeling', icon: 'Box' },
      { name: 'Investigations', icon: 'Search' },
      { name: 'Analyzing Data', icon: 'BarChart' },
      { name: 'Computational Thinking', icon: 'Cpu' },
      { name: 'Explanations & Design', icon: 'Lightbulb' },
      { name: 'Argument from Evidence', icon: 'Scale' },
      { name: 'Communicating Information', icon: 'MessageSquare' },
    ],
    images: [
      { src: '/images/programs/science-lab.jpg', alt: 'Hands-on science activity on a table' },
      { src: '/images/programs/science-digital.jpg', alt: 'Student using a tablet for learning' },
    ],
  },

  // Kindergarten Science Section
  kgScience: {
    id: 'kg-science',
    title: 'Kindergarten Science — Big Questions Kids Love',
    body: [
      'Students explore questions like: What happens when you push or pull harder? How does weather change from day to day? What do plants and animals need to survive, and why do they live where they live?',
      'Students learn patterns, cause and effect, and begin using models and investigations to explain the world.',
    ],
    questions: [
      'What happens when you push or pull harder?',
      'How does weather change from day to day?',
      'What do plants and animals need to survive?',
      'Why do animals live where they live?',
    ],
    image: '/images/programs/kg-science.jpg',
    imageAlt: 'Children exploring nature with magnifiers',
  },

  // Specialist & Support Section
  support: {
    id: 'support',
    title: 'Specialist Learning & Student Support',
    body: [
      'In addition to classroom teachers, specialist teachers cover Performing Arts, Information Communication Technology, Physical Education, and Art & Craft.',
      'Student support services include English as a Second Language (ESL), Reading Recovery, and the Perceptual Motor Program.',
    ],
    specialists: [
      { name: 'Performing Arts', icon: 'Music' },
      { name: 'ICT', icon: 'Laptop' },
      { name: 'Physical Education', icon: 'Dumbbell' },
      { name: 'Art & Craft', icon: 'Palette' },
    ],
    supportServices: [
      { name: 'ESL', icon: 'Languages' },
      { name: 'Reading Recovery', icon: 'BookOpen' },
      { name: 'Perceptual Motor', icon: 'Footprints' },
    ],
    image: '/images/programs/support.jpg',
    imageAlt: 'Teacher supporting a student one-on-one',
  },

  // Daily Schedule Section
  schedule: {
    id: 'schedule',
    title: 'School Day Snapshot',
    body: 'We maintain consistent routines to support learning and student wellbeing.',
    grades: [
      { time: '7:00–7:45', activity: 'Period 1' },
      { time: '7:45–8:30', activity: 'Period 2' },
      { time: '8:30–9:15', activity: 'Period 3' },
      { time: '9:15–9:35', activity: 'Break' },
      { time: '9:35–10:15', activity: 'Period 4' },
      { time: '10:15–11:00', activity: 'Period 5' },
      { time: '11:00–11:45', activity: 'Period 6' },
      { time: '11:45–12:05', activity: 'Break' },
      { time: '12:05–12:50', activity: 'Period 7' },
    ],
    kindergarten: [
      { time: '7:15–8:00', activity: 'Period 1' },
      { time: '8:00–8:45', activity: 'Period 2' },
      { time: '8:45–9:30', activity: 'Period 3' },
      { time: '9:30–10:00', activity: 'Break' },
      { time: '10:00–10:45', activity: 'Period 4' },
      { time: '10:45–11:30', activity: 'Period 5' },
      { time: '11:30–12:15', activity: 'Period 6' },
    ],
  },

  // Assessment CTA Section
  cta: {
    id: 'cta',
    title: 'Ongoing Assessment, Clear Reporting, Strong Partnership',
    body: 'We use contemporary teaching strategies with ongoing assessment and reporting of each child\'s progress—so families understand growth and next steps.',
    cards: [
      {
        title: 'Admissions & Placement',
        description: 'Learn about our enrollment process and find the right program for your child.',
        buttonText: 'Admissions',
        buttonLink: '/admissions',
      },
      {
        title: 'Talk to Us',
        description: 'Have questions? Our team is happy to provide more information about our programs.',
        buttonText: 'Contact Us',
        buttonLink: '/contact',
      },
    ],
    image: '/images/programs/cta.jpg',
    imageAlt: 'Parent and teacher meeting at school',
  },
};

export default programsPage;
