// src/content/admissionsContent.js

export const admissionsPage = {
  // SEO Metadata
  seo: {
    title: 'Admissions | Shams Al Uloom School',
    description: 'Apply any time during the year. Review eligibility, English requirement, placement testing, documents, tuition agreements, and transportation guidance.',
    canonicalPath: '/admissions',
    ogImage: '/images/admissions/hero.jpg',
  },

  // Structured Data (JSON-LD)
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'School',
    name: 'Shams Al Uloom School',
    description: 'Shams Al Uloom School offers American-style education with English-medium instruction. Applications are accepted year-round with priority processing in May.',
    url: 'https://shamsaluloomschool.com/admissions',
    logo: 'https://shamsaluloomschool.com/logo.png',
    address: 'Al Mezaliah District, East Riyadh, Saudi Arabia',
  },

  // Navigation Anchors
  anchors: [
    { id: 'admissions-top', label: 'Top' },
    { id: 'overview', label: 'Overview' },
    { id: 'process', label: 'Process' },
    { id: 'documents', label: 'Documents' },
    { id: 'english', label: 'English' },
    { id: 'age-placement', label: 'Age & Placement' },
    { id: 'tuition', label: 'Tuition' },
    { id: 'transport-withdrawal', label: 'Next Steps' },
  ],

  // Hero Section
  hero: {
    id: 'admissions-top',
    title: 'Admissions',
    subtitle: 'Clear steps, required documents, and placement guidance for families.',
    body: 'Shams Al Uloom School welcomes families who value an American-style education. Courses are taught in English, and students may complete admission testing when arranged.',
    primaryCta: 'Start the Application',
    primaryCtaTarget: 'process',
    secondaryCta: 'Request Information',
    secondaryCtaTarget: 'transport-withdrawal',
    image: '/images/admissions/hero.jpg',
    imageAlt: 'A welcoming school entrance with families arriving',
  },

  // Overview Section
  overview: {
    id: 'overview',
    title: 'Admissions at a glance',
    body: [
      'Applications for enrollment are accepted at any time during the year. In May, all applications are processed according to established priorities—re-enrolling students are given first priority, then applicants are considered according to priority and space available.',
      'The school serves students who will benefit from, as well as contribute to, the wellbeing of the school community. Families choosing Shams typically seek an American-style education for their children.',
    ],
    cards: [
      {
        title: 'Apply Any Time',
        description: 'Applications accepted year-round',
        icon: 'Calendar',
      },
      {
        title: 'Priority in May',
        description: 'Applications processed by priority',
        icon: 'ListChecks',
      },
      {
        title: 'Space Available',
        description: 'Placement by grade availability',
        icon: 'UsersRound',
      },
    ],
    image: '/images/admissions/overview.jpg',
    imageAlt: 'Parents speaking with school staff at the reception desk',
  },

  // Process Section
  process: {
    id: 'process',
    title: 'Step-by-step application process',
    steps: [
      {
        number: 1,
        title: 'Complete Application',
        description: 'Fill out the application/enrollment form.',
        icon: 'FileEdit',
      },
      {
        number: 2,
        title: 'Age Documentation',
        description: 'Provide legal documentation of age.',
        icon: 'IdCard',
      },
      {
        number: 3,
        title: 'School Records',
        description: 'Provide legally attested transcripts and records from the last school attended.',
        icon: 'FolderOpen',
      },
      {
        number: 4,
        title: 'Clearance Letter',
        description: 'Provide a letter of clearance from the previous school attended.',
        icon: 'ShieldCheck',
      },
      {
        number: 5,
        title: 'Admission Testing',
        description: 'Bring the applicant child for admission testing (if arranged).',
        icon: 'ClipboardCheck',
      },
      {
        number: 6,
        title: 'Enrollment Forms',
        description: 'After acceptance: sign Permission Forms, complete Emergency & Health forms, and sign the Tuition Agreement Form.',
        icon: 'PenTool',
      },
    ],
    callout: 'Having documents ready speeds up placement and acceptance.',
  },

  // Documents Section
  documents: {
    id: 'documents',
    title: 'Documents and forms you\'ll need',
    body: 'Prepare the documents below to support timely processing and correct placement.',
    checklist: [
      { text: 'Application/enrollment form (completed)', checked: false },
      { text: 'Legal documentation of age', checked: false },
      { text: 'Legally attested transcripts and records from the last school attended', checked: false },
      { text: 'Letter of clearance from the previous school attended', checked: false },
      { text: 'Emergency & Health forms (after acceptance)', checked: false },
      { text: 'Permission Forms (after acceptance)', checked: false },
      { text: 'Tuition Agreement Form (after acceptance)', checked: false },
    ],
    downloads: [
      {
        title: 'Application Form',
        format: 'PDF',
        href: '/downloads/application-form.pdf',
        icon: 'FileDown',
      },
      {
        title: 'Emergency & Health Form',
        format: 'PDF',
        href: '/downloads/emergency-health-form.pdf',
        icon: 'FileDown',
      },
      {
        title: 'Tuition Agreement',
        format: 'PDF',
        href: '/downloads/tuition-agreement.pdf',
        icon: 'FileDown',
      },
    ],
    image: '/images/admissions/documents.jpg',
    imageAlt: 'A folder with application forms and a checklist',
  },

  // English Requirement Section
  english: {
    id: 'english',
    title: 'English language requirement',
    body: 'Shams Al Uloom School courses are taught in English. Students applying for acceptance must demonstrate a certain level of proficiency in English.',
    cards: [
      {
        title: 'English-Medium Instruction',
        description: 'All subjects are taught in English. Students should be able to understand instructions and participate in classroom activities.',
        icon: 'Languages',
      },
      {
        title: 'Support Pathways',
        description: 'The school offers support services including ESL programs to help students develop English proficiency.',
        icon: 'HeartHandshake',
      },
      {
        title: 'Placement Guidance',
        description: 'English proficiency level helps determine appropriate class placement and support services.',
        icon: 'Compass',
      },
    ],
    image: '/images/admissions/english.jpg',
    imageAlt: 'Student reading an English book with a teacher nearby',
  },

  // Age & Placement Section
  agePlacement: {
    id: 'age-placement',
    title: 'Age eligibility and placement',
    eligibility: [
      {
        level: 'Kindergarten',
        description: 'Children who have the right to enroll in kindergarten are those who completed three years at the beginning of the school year and up to the age of six.',
      },
      {
        level: 'Grade 1',
        description: 'Students who have the right to enroll in 1st grade are those who completed 6 years at the beginning of the academic year, or less by 90 days only.',
      },
    ],
    placementNote: 'Placement of children will be determined by age and by performance on standardized achievement tests.',
    callouts: [
      {
        title: 'Placement is Personalized',
        description: 'Age and performance on tests help determine the best fit for each student.',
        icon: 'UserCircle',
      },
      {
        title: 'Testing May Be Arranged',
        description: 'Admission testing may be scheduled to assess readiness and appropriate placement.',
        icon: 'ClipboardList',
      },
    ],
    image: '/images/admissions/placement.jpg',
    imageAlt: 'Student completing an age-appropriate assessment activity',
  },

  // Tuition & Agreements Section
  tuition: {
    id: 'tuition',
    title: 'Tuition, uniforms, and agreements',
    body: 'Tuition is calculated on a three-semester basis. Partial-year students must pay all tuition for any quarters in which they are enrolled, including partial semesters.',
    note: 'Please confirm current fees with the admissions office.',
    fees: [
      { grade: 'Kindergarten', amount: 'SR 7,000', confirm: false },
      { grade: 'Grades 1–3', amount: 'SR 9,000', confirm: false },
      { grade: 'Grades 4–6', amount: 'SR 9,000', confirm: true },
      { grade: 'Uniform', amount: 'SR 1,500', confirm: false },
      { grade: 'Transportation', amount: 'SR 150', confirm: true },
    ],
    refundNotes: [
      {
        title: 'Reservation',
        description: 'Students who withdraw for more than a whole quarter during the year but intend to return later are required to pay for the time missed to reserve a place for when they return.',
        icon: 'CalendarClock',
      },
      {
        title: 'Refund Policy',
        description: 'Tuition will not be refunded for students who withdraw during the school year except for those whose work necessitates moving out of Riyadh. Refunds will be based on quarterly payments only.',
        icon: 'Receipt',
      },
    ],
  },

  // Transport + Withdrawal + CTA Section
  transportWithdrawal: {
    id: 'transport-withdrawal',
    title: 'Transportation, records, and next steps',
    accordions: [
      {
        id: 'transport',
        title: 'Transportation essentials',
        content: 'Transportation to and from school is the responsibility of parents unless they enroll in the school bus tour. The longest time expected for transportation to or from school should not exceed one hour.',
        icon: 'Bus',
      },
      {
        id: 'bus-rules',
        title: 'Bus rules and changes',
        content: 'Students who take the school bus must respect and obey bus rules; no bus transfers or changes are allowed unless authorized through the Transportation Department.',
        icon: 'Shield',
      },
      {
        id: 'withdrawal',
        title: 'Withdrawal and records release',
        content: 'Parents must complete a "Withdrawal Form" in the office when they withdraw their children from school. All fees, fines, and tuition must be paid before any records or report cards will be released.',
        icon: 'FileX',
      },
    ],
    cta: {
      primary: {
        text: 'Apply for Admission',
        link: '/admissions',
        scrollTarget: 'process',
      },
      secondary: {
        text: 'Contact the School Office',
        link: '/contact',
      },
    },
    image: '/images/admissions/transport.jpg',
    imageAlt: 'A school bus parked safely at the school',
  },
};

export default admissionsPage;
