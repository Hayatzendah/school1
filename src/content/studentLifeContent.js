// src/content/studentLifeContent.js

export const studentLifePage = {
  seo: {
    title: 'Student Life & Policies | Shams Al Uloom School',
    description: 'Explore campus security, emergency procedures, transport rules, library and computer lab guidelines, health policies, and reporting procedures.',
    canonicalPath: '/student-life',
    ogImage: '/images/student-life/hero.jpg',
  },

  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'School',
    name: 'Shams Al Uloom School',
    description: 'Shams Al Uloom School provides a secure learning environment with clear procedures covering campus access, emergencies, transportation, learning resources, and student wellbeing.',
    url: 'https://shamsaluloomschool.com/student-life',
    logo: 'https://shamsaluloomschool.com/logo.png',
    address: 'Al Mezaliah District, East Riyadh, Saudi Arabia',
  },

  anchors: [
    { id: 'life-top', label: 'Top' },
    { id: 'security', label: 'Security' },
    { id: 'emergency', label: 'Emergency' },
    { id: 'transport', label: 'Transport' },
    { id: 'library', label: 'Library' },
    { id: 'digital', label: 'Digital' },
    { id: 'belongings', label: 'Belongings' },
    { id: 'health', label: 'Health' },
    { id: 'community', label: 'Community' },
  ],

  hero: {
    id: 'life-top',
    title: 'Student Life & Policies',
    subtitle: 'Safe routines, clear expectations, and a supportive school culture.',
    body: 'We create a secure learning environment through clear procedures—covering campus access, emergencies, transportation, learning resources, and student wellbeing.',
    primaryCta: 'Campus Safety',
    primaryCtaTarget: 'security',
    secondaryCta: 'Reporting & Support',
    secondaryCtaTarget: 'community',
    image: '/images/student-life/hero.jpg',
    imageAlt: 'Students walking on a clean school campus',
  },

  security: {
    id: 'security',
    title: 'Campus security & visitor procedures',
    body: [
      'Shams Al Uloom School is a secure environment with a guarded campus. Visitors must report to the office upon arrival.',
      'School gates remain closed at all times except during student intake in the morning and student dismissal in the afternoon. Students are not permitted to leave campus during the school day without authorized adult supervision.',
    ],
    practices: [
      { title: 'Visitor Check-In', description: 'All visitors must report to the office upon arrival', icon: 'UserCircle' },
      { title: 'Controlled Access', description: 'Gates open only during intake and dismissal windows', icon: 'Lock' },
      { title: 'Supervised Campus', description: 'Students are supervised throughout the school day', icon: 'Shield' },
      { title: 'No Exit Without Permission', description: 'Students may not leave without written parent permission and administrative approval', icon: 'FileCheck' },
    ],
    image: '/images/student-life/security.jpg',
    imageAlt: 'A school entrance gate with security signage',
  },

  emergency: {
    id: 'emergency',
    title: 'Emergency preparedness & drills',
    body: 'The school maintains emergency procedures and safety drills. Staff follow written emergency guidance and drills are documented.',
    focus: [
      { title: 'Fire Safety', description: 'Evacuation procedures and regular fire drills', icon: 'Flame' },
      { title: 'Severe Weather', description: 'Earthquake and severe weather drill protocols', icon: 'CloudLightning' },
      { title: 'Lockdown Drills', description: 'Preparedness for intruder or lockdown situations', icon: 'Lock' },
      { title: 'Medical Readiness', description: 'CPR/AED awareness and emergency medical response', icon: 'HeartPulse' },
      { title: 'Crisis Response', description: 'Clear roles for staff during emergency situations', icon: 'ClipboardList' },
    ],
    accordions: [
      {
        id: 'crisis-hours',
        title: 'If a crisis occurs during school hours',
        content: 'Children are not allowed to leave alone; pickup must be by an authorized adult. The school will follow established crisis communication procedures to notify families.',
        icon: 'AlertTriangle',
      },
      {
        id: 'early-dismissal',
        title: 'If early dismissal or relocation happens',
        content: 'Families should plan ahead and ensure children know the emergency plan. Discuss pickup arrangements and ensure emergency contact information is current.',
        icon: 'Home',
      },
      {
        id: 'drills-documentation',
        title: 'Drills and documentation',
        content: 'The school keeps records of all safety drills including date and time. Staff receive guidance on emergency procedures, and drill participation is documented.',
        icon: 'FileText',
      },
    ],
    image: '/images/student-life/emergency.jpg',
    imageAlt: 'A classroom safety plan posted near a door',
  },

  transport: {
    id: 'transport',
    title: 'Transportation guidelines & bus conduct',
    body: 'Transportation to and from school is the responsibility of parents unless students are enrolled in school transportation. The expected travel time to or from school should not exceed one hour.',
    cards: [
      {
        title: 'Transportation Basics',
        description: 'Parent responsibility unless enrolled in school transportation. Expected commute time should not exceed one hour.',
        icon: 'Car',
      },
      {
        title: 'Bus Rules',
        description: 'Students must respect and obey bus rules and safety lessons. No bus transfers or changes unless authorized by the Transportation Department.',
        icon: 'Bus',
      },
    ],
    emergencyPlan: {
      title: 'Family Emergency Plan',
      points: [
        'If an emergency occurs, students may be transported home at any time.',
        'Families should arrange a plan for authorized pickup.',
        'Consider neighbor backup if needed.',
        'Ensure house key access for children old enough to be home alone.',
      ],
      icon: 'AlertCircle',
    },
    image: '/images/student-life/bus.jpg',
    imageAlt: 'A school bus parked safely',
  },

  library: {
    id: 'library',
    title: 'Library use and borrowing',
    body: 'We encourage reading and research with clear library routines and responsible borrowing.',
    rules: [
      'Students can sign out books on their library day when the librarian is present.',
      'Kindergarten and Grade 1 students may borrow two books at a time; other students may borrow three.',
      'Magazines and reference materials are for in-library use only.',
      'The library is available for research with teacher supervision.',
      'Overdue materials may incur daily fines.',
      'Records/transcripts may be held until borrowed items are returned and fines are paid.',
    ],
    stats: [
      { label: 'KG & Grade 1', value: '2 books' },
      { label: 'Grades 2+', value: '3 books' },
      { label: 'Reference', value: 'In-library only' },
    ],
    image: '/images/student-life/library.jpg',
    imageAlt: 'Students reading books in a school library',
  },

  digital: {
    id: 'digital',
    title: 'Computer lab & responsible technology use',
    body: 'Technology supports educational activities and access to information. Use at school is for educational purposes only.',
    rules: [
      'Never share personal information online.',
      'Do not open email from unknown senders.',
      'Do not communicate online without school permission.',
      'Report inappropriate messages to a teacher.',
      'Do not use technology to bully or spread hatred.',
      'Avoid inappropriate websites.',
      'Do not tamper with others\' files or work.',
      'Never install software.',
      'Do not change hardware.',
      'Report damage or malfunctions immediately.',
    ],
    note: 'Failure to follow these rules may result in losing computer use privileges.',
    image: '/images/student-life/computer-lab.jpg',
    imageAlt: 'Students using computers in a supervised lab',
  },

  belongings: {
    id: 'belongings',
    title: 'Personal items and belongings',
    body: 'Personal items can cause conflict and distract from learning. For this reason, personal items are prohibited unless a teacher gives permission.',
    prohibitedItems: [
      'Toys',
      'Skateboards',
      'Balls and frisbees',
      'Electronic devices',
      'MP3 players',
      'Cell phones',
      'Trading cards',
    ],
    policyNotes: [
      'Items may be confiscated by staff.',
      'Items are returned to parents at a time administration deems appropriate.',
    ],
    image: '/images/student-life/belongings.jpg',
    imageAlt: 'A labeled lost-and-found shelf or student cubbies',
  },

  health: {
    id: 'health',
    title: 'Health and medication procedures',
    body: 'Student wellbeing is a shared responsibility. Medication is not administered at school without required forms.',
    checklist: [
      'No medication will be administered without a permission slip and a doctor\'s prescription.',
      'Students may not bring medication to be self-administered.',
      'Forms are available at the school office.',
    ],
    reminder: 'Keep emergency contact information current and notify the school about relevant health needs.',
    image: '/images/student-life/health.jpg',
    imageAlt: 'A school health office or first aid kit',
  },

  community: {
    id: 'community',
    title: 'Respectful community, reporting, and protection',
    body: 'Students are provided a learning environment free from discrimination, harassment, bullying, and intimidation, supported by clear reporting and investigation procedures.',
    tabs: [
      {
        id: 'non-discrimination',
        title: 'Non-Discrimination & Anti-Bullying',
        content: [
          'Students are provided a learning environment free from sexual, racial, ethnic, and religious discrimination.',
          'Bullying, cyber-bullying, and intimidation are prohibited on school grounds, school activities, and school transportation.',
          'Students may report incidents to a teacher, administrator, or school official.',
          'Privacy is respected, and there is no retaliation for reporting.',
        ],
        icon: 'ShieldCheck',
      },
      {
        id: 'complaint-handling',
        title: 'Complaint Handling',
        content: [
          'Staff notify the principal or designee immediately upon receiving a report.',
          'The principal or designee investigates and resolves complaints.',
          'Investigations are initiated within 48 hours and completed with appropriate intervention within 20 calendar days.',
          'Documentation is provided if timelines cannot be met.',
        ],
        icon: 'FileSearch',
      },
      {
        id: 'serious-offenses',
        title: 'Serious Safety Offenses & Child Protection',
        content: [
          'Certain offenses are not tolerated to protect a safe learning environment, including weapons, drugs, serious assault, and credible threats.',
          'All personnel are alert to evidence of child abuse or neglect.',
          'Suspicions must be reported immediately through appropriate reporting channels.',
          'Confidentiality protections exist for the reporter.',
        ],
        icon: 'AlertOctagon',
      },
    ],
    cta: {
      primary: {
        text: 'Contact the School Office',
        link: '/contact',
      },
      secondary: {
        text: 'Admissions',
        link: '/admissions',
      },
    },
    image: '/images/student-life/community.jpg',
    imageAlt: 'Students working together respectfully in class',
  },
};

export default studentLifePage;
