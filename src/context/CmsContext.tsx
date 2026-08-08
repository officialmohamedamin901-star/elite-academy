import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, doc, setDoc, deleteDoc, onSnapshot } from 'firebase/firestore';
import {
  SCHOOL_INFO,
  LEADERSHIP_PROFILES,
  GALLERY_ITEMS,
  NEWS_ITEMS,
  UPCOMING_EVENTS,
  DOWNLOAD_DOCUMENTS,
  TESTIMONIALS,
  FEE_SCHEDULE,
  FAQS
} from '../data/schoolData';

import {
  LeaderProfile,
  TeacherProfile,
  AcademicGrade,
  GalleryItem,
  MediaItem,
  NewsItem,
  SchoolEvent,
  DownloadDoc,
  Testimonial,
  Achievement,
  FeeItem,
  FAQItem,
  ApplicationRecord,
  HomepageSettings,
  WebsiteSettings,
  SeoSettings,
  CmsUser,
  ActivityLog,
  BackupRecord
} from '../types';

// Default initial datasets for CMS
const INITIAL_TEACHERS: TeacherProfile[] = [
  {
    id: 'tech-1',
    name: 'Mr. Mohamed Barre Gedi',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    grade: 'Grade 1 - 9',
    subject: 'Computer Science & ICT',
    bio: 'Pioneer of the school solar ICT lab. Teaches digital literacy, Scratch coding, and internet safety.',
    qualification: 'BSc Computer Science',
    experience: '8 Years',
    displayOrder: 1,
    activeStatus: true
  },
  {
    id: 'tech-2',
    name: 'Madam Fatuma Abdi Farah',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    grade: 'PP1 - PP2',
    subject: 'Early Years Development',
    bio: 'Specialist in play-based foundational literacy and numeracy for pre-primary learners.',
    qualification: 'Diploma ECDE',
    experience: '13 Years',
    displayOrder: 2,
    activeStatus: true
  },
  {
    id: 'tech-3',
    name: 'Mr. Abdullahi Sheikh Ali',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    grade: 'Grade 7 - 9',
    subject: 'Mathematics & Physics',
    bio: 'Inspires curiosity in STEM fields and coaches the school robotics & science fair teams.',
    qualification: 'B.Ed Science',
    experience: '10 Years',
    displayOrder: 3,
    activeStatus: true
  },
  {
    id: 'tech-4',
    name: 'Mrs. Halima Osman',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    grade: 'Grade 4 - 6',
    subject: 'English & Literature',
    bio: 'Fosters debate, creative writing, and public speaking across primary upper grades.',
    qualification: 'M.Ed Language Pedagogy',
    experience: '12 Years',
    displayOrder: 4,
    activeStatus: true
  }
];

const INITIAL_PROGRAMS: AcademicGrade[] = [
  {
    id: 'prog-pp1',
    level: 'Early Years',
    grade: 'PP1 (Pre-Primary 1)',
    ageRange: '4 - 5 Years',
    description: 'Foundational play-based sensory learning, language social skills, and creative arts.',
    keyLearningAreas: ['Language Activities', 'Mathematical Activities', 'Environmental Activities', 'Psychomotor & Creative Arts'],
    cbcfocus: 'Exploration, socialization, motor skills & oral fluency.',
    iconName: 'Baby',
    imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80',
    activities: ['Phonics storytelling', 'Color & shape sorting', 'Outdoor play & rhymes'],
    objectives: ['Build early communication skills', 'Foster emotional security', 'Develop fine motor coordination']
  },
  {
    id: 'prog-pp2',
    level: 'Early Years',
    grade: 'PP2 (Pre-Primary 2)',
    ageRange: '5 - 6 Years',
    description: 'Transition to structured reading phonics, elementary numbers, and interactive group play.',
    keyLearningAreas: ['Reading & Literacy', 'Number Concept', 'Religious Education', 'Creative Expressions'],
    cbcfocus: 'Pre-reading, counting, social values & independent habits.',
    iconName: 'Sparkles',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    activities: ['Letter tracing', 'Counting games', 'Group singing & ethics'],
    objectives: ['Master basic number concepts', 'Blend 3-letter sounds', 'Build peer cooperation']
  },
  {
    id: 'prog-g1',
    level: 'Primary School',
    grade: 'Grade 1',
    ageRange: '6 - 7 Years',
    description: 'Formal introduction to CBC learning areas, basic computer lab usage, and Kiswahili/English literacy.',
    keyLearningAreas: ['Literacy & Language', 'Mathematics', 'Environmental Studies', 'Hygiene & Nutrition', 'ICT Basics'],
    cbcfocus: 'Core literacy, numeracy, hygiene habits & digital curiosity.',
    iconName: 'BookOpen',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    activities: ['Computer keyboard practice', 'Storybook reading', 'Junior science observations'],
    objectives: ['Read short paragraphs', 'Solve single-digit arithmetic', 'Understand personal hygiene']
  },
  {
    id: 'prog-g2',
    level: 'Primary School',
    grade: 'Grade 2',
    ageRange: '7 - 8 Years',
    description: 'Deepening comprehension, practical math applications, and introductory environmental projects.',
    keyLearningAreas: ['Kiswahili & English', 'Mathematics', 'Religious Education', 'Movement & Creative Arts'],
    cbcfocus: 'Problem-solving, reading fluency, and practical CBC portfolio building.',
    iconName: 'Layers',
    imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
    activities: ['Mini plant growth monitoring', 'Tablet-based educational games', 'Art drawing'],
    objectives: ['Perform two-digit math', 'Write short compositions', 'Conduct simple experiments']
  },
  {
    id: 'prog-g3',
    level: 'Primary School',
    grade: 'Grade 3',
    ageRange: '8 - 9 Years',
    description: 'Preparation for Upper Primary with structured continuous assessment and Scratch coding intro.',
    keyLearningAreas: ['Integrated Science', 'Mathematics', 'Social Studies', 'Creative Arts', 'Digital Literacy'],
    cbcfocus: 'Critical thinking, digital storytelling & national assessment readiness.',
    iconName: 'Award',
    imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80',
    activities: ['Scratch animation projects', 'Community cleanliness drives', 'Public speaking'],
    objectives: ['Master basic coding logic', 'Excellence in Grade 3 assessment', 'Demonstrate leadership']
  },
  {
    id: 'prog-g4',
    level: 'Primary School',
    grade: 'Grade 4',
    ageRange: '9 - 10 Years',
    description: 'Upper Primary milestone with specialized subjects including Agriculture, Home Science & French/Arabic.',
    keyLearningAreas: ['Science & Technology', 'Agriculture & Nutrition', 'Mathematics', 'Social Studies', 'Foreign Languages'],
    cbcfocus: 'Practical experimentation, agricultural projects & language diversity.',
    iconName: 'GraduationCap',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    activities: ['School vegetable garden management', 'Solar energy experiments', 'Language clubs'],
    objectives: ['Understand ecological systems', 'Apply math in trade', 'Speak introductory second language']
  },
  {
    id: 'prog-g5',
    level: 'Primary School',
    grade: 'Grade 5',
    ageRange: '10 - 11 Years',
    description: 'Advanced project-based learning, ICT lab research, and regional cultural heritage studies.',
    keyLearningAreas: ['Mathematics', 'Science & Tech', 'Social Studies', 'Physical Health Education', 'Arts & Craft'],
    cbcfocus: 'Analytical research, athletic development & teamwork.',
    iconName: 'Cpu',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    activities: ['Science fair exhibitions', 'Football & volleyball tournaments', '3D modeling'],
    objectives: ['Conduct guided research', 'Excel in inter-school athletics', 'Build complex art models']
  },
  {
    id: 'prog-g6',
    level: 'Primary School',
    grade: 'Grade 6',
    ageRange: '11 - 12 Years',
    description: 'Final primary grade preparing learners for KPSEA national assessment and Junior School transition.',
    keyLearningAreas: ['KPSEA Revision Subjects', 'STEM Projects', 'Social Ethics', 'Advanced ICT'],
    cbcfocus: 'Exam mastery, career orientation & Junior High readiness.',
    iconName: 'ShieldCheck',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    activities: ['Mock KPSEA exams', 'Junior High orientation tours', 'Leadership prefect elections'],
    objectives: ['Top national KPSEA performance', 'Seamless transition to JSS', 'Matured moral character']
  },
  {
    id: 'prog-g7',
    level: 'Junior School',
    grade: 'Grade 7 (JSS)',
    ageRange: '12 - 13 Years',
    description: 'Junior Secondary entry with specialized science laboratories, Pre-Technical & Career Studies.',
    keyLearningAreas: ['Integrated Science', 'Pre-Technical Studies', 'Agriculture', 'Computer Studies', 'Social Studies'],
    cbcfocus: 'Laboratory skills, pre-career technical exploration & digital innovation.',
    iconName: 'Compass',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    activities: ['Physics & Chemistry lab practicals', 'Robotics building', 'Technical drawing'],
    objectives: ['Master laboratory apparatus', 'Design functional electrical circuits', 'Career profiling']
  },
  {
    id: 'prog-g8',
    level: 'Junior School',
    grade: 'Grade 8 (JSS)',
    ageRange: '13 - 14 Years',
    description: 'Advanced STEM pathways, business studies fundamentals, and community service projects.',
    keyLearningAreas: ['Advanced STEM', 'Business Studies', 'Life Skills', 'Performing Arts', 'Foreign Language'],
    cbcfocus: 'Entrepreneurship concepts, community problem solving & scientific inquiry.',
    iconName: 'BarChart',
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
    activities: ['Mini business plan presentation', 'Wajir solar initiative field study', 'Debate league'],
    objectives: ['Formulate business plans', 'Analyze environmental data', 'Lead community initiatives']
  },
  {
    id: 'prog-g9',
    level: 'Junior School',
    grade: 'Grade 9 (JSS)',
    ageRange: '14 - 15 Years',
    description: 'Senior Secondary prep, national JSS assessment readiness, and specialized career pathway selection.',
    keyLearningAreas: ['National JSS Subjects', 'Pre-Engineering', 'Medical Sciences Intro', 'Advanced Humanities'],
    cbcfocus: 'Senior School pathway placement (STEM, Social Sciences, Arts/Sports).',
    iconName: 'Target',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    activities: ['Senior high school pathway symposium', 'National science congress', 'Graduation ceremony'],
    objectives: ['Top tier national placement', 'Clear career pathway selection', 'Lifelong learning mindset']
  }
];

const INITIAL_APPLICATIONS: ApplicationRecord[] = [
  {
    id: 'app-1',
    refNumber: 'EIA-2026-8942',
    studentName: 'Farhiya Abdi Mohamud',
    dateOfBirth: '2017-05-12',
    gender: 'Female',
    parentName: 'Eng. Abdi Mohamud',
    parentPhone: '+254 722 111 222',
    parentEmail: 'abdi.mohamud@gmail.com',
    gradeApplied: 'Grade 4',
    previousSchool: 'Wajir Primary School',
    status: 'Approved',
    submissionDate: '2026-07-28',
    notes: 'Document verification completed. Fee invoice sent.',
    needsTransport: true,
    needsLunch: true
  },
  {
    id: 'app-2',
    refNumber: 'EIA-2026-8943',
    studentName: 'Hamza Hassan Ibrahim',
    dateOfBirth: '2019-11-04',
    gender: 'Male',
    parentName: 'Hassan Ibrahim',
    parentPhone: '+254 733 444 555',
    parentEmail: 'hassan.ibrahim@outlook.com',
    gradeApplied: 'Grade 1',
    previousSchool: 'Early Stars Kindergarten',
    status: 'Under Review',
    submissionDate: '2026-08-01',
    notes: 'Awaiting birth certificate copy verification.',
    needsTransport: true,
    needsLunch: true
  },
  {
    id: 'app-3',
    refNumber: 'EIA-2026-8944',
    studentName: 'Zamzam Mohamed Noor',
    dateOfBirth: '2014-02-18',
    gender: 'Female',
    parentName: 'Dr. Mohamed Noor',
    parentPhone: '+254 711 888 999',
    parentEmail: 'mnoor@wajirhospital.org',
    gradeApplied: 'Grade 7 (JSS)',
    previousSchool: 'Al-Ansaar Academy',
    status: 'Pending',
    submissionDate: '2026-08-04',
    notes: 'Submitted online via Admissions Fee Estimator.',
    needsTransport: false,
    needsLunch: true
  }
];

const INITIAL_HOMEPAGE_SETTINGS: HomepageSettings = {
  schoolName: SCHOOL_INFO.name,
  schoolLogoUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=200&q=80',
  faviconUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=100&q=80',
  heroTitle: 'Shaping Confident Leaders with Knowledge, Faith & Character',
  heroSubtitle: "Elite Integrated Academy provides world-class basic education in Wajir, Kenya. Combining Kenya's Competency-Based Curriculum (CBC) with state-of-the-art ICT facilities, moral discipline, and personal mentorship.",
  primaryButtonText: 'Enroll Your Child Now',
  primaryButtonLink: 'admissions',
  secondaryButtonText: 'Explore Campus Life',
  secondaryButtonLink: 'student-life',
  heroImages: [
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1600&q=80'
  ],
  heroVideoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  principalWelcomeText: 'Welcome to Elite Integrated Academy! As Principal, I am proud to lead an institution dedicated to academic excellence, Islamic moral values, and digital innovation right here in Wajir County.',
  principalName: 'Mr. Hassan Ibrahim Noor',
  principalTitle: 'Headteacher & Academic Director',
  principalPhotoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  sectionOrder: ['hero', 'stats', 'advantages', 'principal', 'leadership', 'programs', 'life', 'gallery', 'testimonials', 'news', 'cta'],
  sectionVisibility: {
    hero: true,
    stats: true,
    advantages: true,
    principal: true,
    leadership: true,
    programs: true,
    life: true,
    gallery: true,
    testimonials: true,
    news: true,
    cta: true
  }
};

const INITIAL_WEBSITE_SETTINGS: WebsiteSettings = {
  motto: SCHOOL_INFO.motto,
  mission: SCHOOL_INFO.mission,
  vision: SCHOOL_INFO.vision,
  themePrimaryColor: '#3D2314', // Chocolate 900
  themeAccentColor: '#C68A35', // Caramel 500
  fontFamily: 'Plus Jakarta Sans',
  footerText: '© 2026 Elite Integrated Academy Wajir. All Rights Reserved. Accredited by Ministry of Education, Kenya.',
  contactAddress: SCHOOL_INFO.location,
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Wajir,+Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed',
  sectionVisibility: {
    hero: true,
    stats: true,
    principal: true,
    leadership: true,
    programs: true,
    gallery: true,
    news: true,
    testimonials: true
  }
};

const INITIAL_SEO_SETTINGS: SeoSettings = {
  metaTitle: 'Elite Integrated Academy | Top Primary & Junior Secondary School in Wajir, Kenya',
  metaDescription: 'Elite Integrated Academy offers premier CBC primary, pre-primary, and Junior Secondary education in Wajir, Kenya, featuring modern ICT labs, Islamic values, and academic excellence.',
  metaKeywords: 'Wajir School, CBC Primary Kenya, Elite Integrated Academy, Junior Secondary Wajir, Top Schools Wajir, Wajir Education',
  ogImageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
  twitterHandle: '@EliteAcademyWjr',
  canonicalUrl: 'https://eliteacademy.ac.ke',
  robotsTxt: 'User-agent: *\nAllow: /\nSitemap: https://eliteacademy.ac.ke/sitemap.xml',
  structuredDataJson: JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: 'Elite Integrated Academy',
      address: 'School Road, Wajir Town, Kenya',
      telephone: '+254722000111',
      url: 'https://eliteacademy.ac.ke'
    },
    null,
    2
  )
};

const INITIAL_MEDIA_LIBRARY: MediaItem[] = [
  {
    id: 'med-1',
    name: 'school_main_building.jpg',
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
    category: 'Building',
    fileSize: '1.2 MB',
    uploadedAt: '2026-07-15',
    altText: 'Front facade of Elite Integrated Academy Wajir'
  },
  {
    id: 'med-2',
    name: 'solar_ict_lab.jpg',
    url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    category: 'ICT Lab',
    fileSize: '890 KB',
    uploadedAt: '2026-07-20',
    altText: 'Students learning coding in solar-powered computer lab'
  },
  {
    id: 'med-3',
    name: 'science_experiment.jpg',
    url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    category: 'Classrooms',
    fileSize: '1.4 MB',
    uploadedAt: '2026-07-22',
    altText: 'Junior Secondary students conducting science experiments'
  },
  {
    id: 'med-4',
    name: 'school_bus_fleet.jpg',
    url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    category: 'Transport',
    fileSize: '950 KB',
    uploadedAt: '2026-07-25',
    altText: 'Elite Integrated Academy yellow bus fleet'
  }
];

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Top Primary School in Wajir West District',
    year: '2025',
    category: 'Academic',
    description: 'Awarded by the Ministry of Education for outstanding KPSEA learner assessment performance.',
    icon: 'Trophy',
    featured: true
  },
  {
    id: 'ach-2',
    title: 'Regional Solar Robotics Competition - 1st Runner Up',
    year: '2025',
    category: 'Robotics',
    description: 'Grade 7 learners designed an automated solar irrigation model for Arid lands.',
    icon: 'Cpu',
    featured: true
  },
  {
    id: 'ach-3',
    title: 'National CBC Innovation Model School',
    year: '2024',
    category: 'Academic',
    description: 'Recognized by KICD for exemplary integration of digital learning and moral instruction.',
    icon: 'Sparkles',
    featured: true
  }
];

const INITIAL_USERS: CmsUser[] = [
  {
    id: 'usr-1',
    name: 'Dr. Abdiwahab Mohamed',
    username: 'admin',
    email: 'chairman@eliteacademy.ac.ke',
    role: 'Administrator',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    status: 'Active',
    lastLogin: '2026-08-06 05:30'
  },
  {
    id: 'usr-2',
    name: 'Mr. Hassan Ibrahim Noor',
    username: 'headteacher',
    email: 'headteacher@eliteacademy.ac.ke',
    role: 'Editor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    status: 'Active',
    lastLogin: '2026-08-05 14:15'
  },
  {
    id: 'usr-3',
    name: 'Ms. Amina Abdirahman',
    username: 'admissions',
    email: 'admissions@eliteacademy.ac.ke',
    role: 'Admissions Officer',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    status: 'Active',
    lastLogin: '2026-08-06 04:50'
  }
];

const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    action: 'Approved Application',
    module: 'Applications',
    user: 'Ms. Amina Abdirahman',
    timestamp: '2026-08-06 05:12',
    details: 'Approved learner application for Farhiya Abdi Mohamud (EIA-2026-8942)',
    type: 'success'
  },
  {
    id: 'log-2',
    action: 'Updated Fee Schedule',
    module: 'Admissions',
    user: 'Dr. Abdiwahab Mohamed',
    timestamp: '2026-08-05 16:30',
    details: 'Updated Junior Secondary Tuition Fee to KES 26,500/term',
    type: 'info'
  },
  {
    id: 'log-3',
    action: 'Published News Article',
    module: 'News',
    user: 'Mr. Hassan Ibrahim Noor',
    timestamp: '2026-08-04 11:20',
    details: 'Published news: "Elite Learners Win Wajir Regional Solar Robotics Fair"',
    type: 'success'
  }
];

const INITIAL_BACKUPS: BackupRecord[] = [
  {
    id: 'bk-1',
    filename: 'eia_cms_backup_2026_08_01.json',
    timestamp: '2026-08-01 00:00',
    size: '1.4 MB',
    createdBy: 'System Scheduled Backup'
  },
  {
    id: 'bk-2',
    filename: 'eia_cms_backup_2026_07_15.json',
    timestamp: '2026-07-15 12:00',
    size: '1.3 MB',
    createdBy: 'Dr. Abdiwahab Mohamed'
  }
];

// Context Interface
interface CmsContextType {
  schoolInfo: typeof SCHOOL_INFO;
  homepageSettings: HomepageSettings;
  websiteSettings: WebsiteSettings;
  seoSettings: SeoSettings;
  leadership: LeaderProfile[];
  teachers: TeacherProfile[];
  programs: AcademicGrade[];
  applications: ApplicationRecord[];
  gallery: GalleryItem[];
  mediaLibrary: MediaItem[];
  news: NewsItem[];
  events: SchoolEvent[];
  downloads: DownloadDoc[];
  testimonials: Testimonial[];
  achievements: Achievement[];
  adminUsers: CmsUser[];
  users: CmsUser[];
  activityLogs: ActivityLog[];
  backups: BackupRecord[];
  currentAdmin: CmsUser;

  // Actions
  updateSchoolInfo: (data: Partial<typeof SCHOOL_INFO>) => void;
  updateHomepageSettings: (data: Partial<HomepageSettings>) => void;
  updateWebsiteSettings: (data: Partial<WebsiteSettings>) => void;
  updateSeoSettings: (data: Partial<SeoSettings>) => void;
  
  addLeader: (item: LeaderProfile) => void;
  updateLeader: (id: string, data: Partial<LeaderProfile>) => void;
  deleteLeader: (id: string) => void;
  reorderLeaders: (items: LeaderProfile[]) => void;

  addTeacher: (item: TeacherProfile) => void;
  updateTeacher: (id: string, data: Partial<TeacherProfile>) => void;
  deleteTeacher: (id: string) => void;

  updateProgram: (id: string, data: Partial<AcademicGrade>) => void;

  addApplication: (app: Omit<ApplicationRecord, 'id' | 'refNumber' | 'submissionDate'>) => ApplicationRecord;
  updateApplicationStatus: (id: string, status: ApplicationRecord['status'], notes?: string) => void;
  deleteApplication: (id: string) => void;

  addGalleryItem: (item: GalleryItem) => void;
  updateGalleryItem: (id: string, data: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;

  addMediaItem: (item: MediaItem) => void;
  deleteMediaItem: (id: string) => void;

  addNews: (item: NewsItem) => void;
  updateNews: (id: string, data: Partial<NewsItem>) => void;
  deleteNews: (id: string) => void;

  addEvent: (item: SchoolEvent) => void;
  updateEvent: (id: string, data: Partial<SchoolEvent>) => void;
  deleteEvent: (id: string) => void;

  addDownload: (item: DownloadDoc) => void;
  updateDownload: (id: string, data: Partial<DownloadDoc>) => void;
  deleteDownload: (id: string) => void;

  addTestimonial: (item: Testimonial) => void;
  updateTestimonial: (id: string, data: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;

  addAchievement: (item: Achievement) => void;
  updateAchievement: (id: string, data: Partial<Achievement>) => void;
  deleteAchievement: (id: string) => void;

  addUser: (item: CmsUser) => void;
  updateUser: (id: string, data: Partial<CmsUser>) => void;
  deleteUser: (id: string) => void;

  createBackup: () => BackupRecord;
  restoreBackup: (backupContentJson: string) => boolean;
  exportCmsBackup: () => string;
  importCmsBackup: (backupContentJson: string) => boolean;
  logActivity: (action: string, module: string, details: string, type?: ActivityLog['type']) => void;
  resetToDefaults: () => void;
}

const CmsContext = createContext<CmsContextType | undefined>(undefined);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial states from localStorage if available
  const [schoolInfo, setSchoolInfo] = useState<typeof SCHOOL_INFO>(() => {
    const saved = localStorage.getItem('eia_cms_school_info');
    return saved ? JSON.parse(saved) : SCHOOL_INFO;
  });

  const [homepageSettings, setHomepageSettings] = useState<HomepageSettings>(() => {
    const saved = localStorage.getItem('eia_cms_homepage');
    return saved ? JSON.parse(saved) : INITIAL_HOMEPAGE_SETTINGS;
  });

  const [websiteSettings, setWebsiteSettings] = useState<WebsiteSettings>(() => {
    const saved = localStorage.getItem('eia_cms_website_settings');
    return saved ? JSON.parse(saved) : INITIAL_WEBSITE_SETTINGS;
  });

  const [seoSettings, setSeoSettings] = useState<SeoSettings>(() => {
    const saved = localStorage.getItem('eia_cms_seo');
    return saved ? JSON.parse(saved) : INITIAL_SEO_SETTINGS;
  });

  const [leadership, setLeadership] = useState<LeaderProfile[]>(() => {
    const saved = localStorage.getItem('eia_cms_leadership');
    return saved ? JSON.parse(saved) : LEADERSHIP_PROFILES.map((l, idx) => ({ ...l, featured: true, displayOrder: idx + 1, status: 'published' }));
  });

  const [teachers, setTeachers] = useState<TeacherProfile[]>(() => {
    const saved = localStorage.getItem('eia_cms_teachers');
    return saved ? JSON.parse(saved) : INITIAL_TEACHERS;
  });

  const [programs, setPrograms] = useState<AcademicGrade[]>(() => {
    const saved = localStorage.getItem('eia_cms_programs');
    return saved ? JSON.parse(saved) : INITIAL_PROGRAMS;
  });

  const [applications, setApplications] = useState<ApplicationRecord[]>(() => {
    const saved = localStorage.getItem('eia_cms_applications');
    return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('eia_cms_gallery');
    return saved ? JSON.parse(saved) : GALLERY_ITEMS;
  });

  const [mediaLibrary, setMediaLibrary] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem('eia_cms_media');
    return saved ? JSON.parse(saved) : INITIAL_MEDIA_LIBRARY;
  });

  const [news, setNews] = useState<NewsItem[]>(() => {
    const saved = localStorage.getItem('eia_cms_news');
    return saved ? JSON.parse(saved) : NEWS_ITEMS.map((n) => ({ ...n, status: 'published' }));
  });

  const [events, setEvents] = useState<SchoolEvent[]>(() => {
    const saved = localStorage.getItem('eia_cms_events');
    return saved ? JSON.parse(saved) : UPCOMING_EVENTS;
  });

  const [downloads, setDownloads] = useState<DownloadDoc[]>(() => {
    const saved = localStorage.getItem('eia_cms_downloads');
    return saved ? JSON.parse(saved) : DOWNLOAD_DOCUMENTS;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('eia_cms_testimonials');
    return saved ? JSON.parse(saved) : TESTIMONIALS;
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem('eia_cms_achievements');
    return saved ? JSON.parse(saved) : INITIAL_ACHIEVEMENTS;
  });

  const [users, setUsers] = useState<CmsUser[]>(() => {
    const saved = localStorage.getItem('eia_cms_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('eia_cms_logs');
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  const [backups, setBackups] = useState<BackupRecord[]>(() => {
    const saved = localStorage.getItem('eia_cms_backups');
    return saved ? JSON.parse(saved) : INITIAL_BACKUPS;
  });

  const currentAdmin = users[0] || INITIAL_USERS[0];

  // Sync state to localStorage on every change
  useEffect(() => {
    localStorage.setItem('eia_cms_school_info', JSON.stringify(schoolInfo));
    localStorage.setItem('eia_cms_homepage', JSON.stringify(homepageSettings));
    localStorage.setItem('eia_cms_website_settings', JSON.stringify(websiteSettings));
    localStorage.setItem('eia_cms_seo', JSON.stringify(seoSettings));
    localStorage.setItem('eia_cms_leadership', JSON.stringify(leadership));
    localStorage.setItem('eia_cms_teachers', JSON.stringify(teachers));
    localStorage.setItem('eia_cms_programs', JSON.stringify(programs));
    localStorage.setItem('eia_cms_applications', JSON.stringify(applications));
    localStorage.setItem('eia_cms_gallery', JSON.stringify(gallery));
    localStorage.setItem('eia_cms_media', JSON.stringify(mediaLibrary));
    localStorage.setItem('eia_cms_news', JSON.stringify(news));
    localStorage.setItem('eia_cms_events', JSON.stringify(events));
    localStorage.setItem('eia_cms_downloads', JSON.stringify(downloads));
    localStorage.setItem('eia_cms_testimonials', JSON.stringify(testimonials));
    localStorage.setItem('eia_cms_achievements', JSON.stringify(achievements));
    localStorage.setItem('eia_cms_users', JSON.stringify(users));
    localStorage.setItem('eia_cms_logs', JSON.stringify(activityLogs));
    localStorage.setItem('eia_cms_backups', JSON.stringify(backups));
  }, [
    schoolInfo,
    homepageSettings,
    websiteSettings,
    seoSettings,
    leadership,
    teachers,
    programs,
    applications,
    gallery,
    mediaLibrary,
    news,
    events,
    downloads,
    testimonials,
    achievements,
    users,
    activityLogs,
    backups
  ]);

  const logActivity = (action: string, module: string, details: string, type: ActivityLog['type'] = 'info') => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      action,
      module,
      user: currentAdmin.name,
      timestamp: new Date().toLocaleString(),
      details,
      type
    };
    setActivityLogs((prev) => [newLog, ...prev.slice(0, 99)]);
  };

  // Updaters
  const updateSchoolInfo = (data: Partial<typeof SCHOOL_INFO>) => {
    setSchoolInfo((prev) => ({ ...prev, ...data }));
    logActivity('Updated School Info', 'Settings', 'Modified general school settings');
  };

  const updateHomepageSettings = (data: Partial<HomepageSettings>) => {
    setHomepageSettings((prev) => ({ ...prev, ...data }));
    logActivity('Updated Homepage', 'Homepage', 'Modified hero, principal message or section visibility');
  };

  const updateWebsiteSettings = (data: Partial<WebsiteSettings>) => {
    setWebsiteSettings((prev) => {
      const updated = { ...prev, ...data };
      setDoc(doc(db, 'settings', 'website'), updated).catch((err) => {
        handleFirestoreError(err, OperationType.UPDATE, 'settings/website');
      });
      return updated;
    });
    logActivity('Updated Website Settings', 'Website Settings', 'Modified brand colors or footer text');
  };

  const updateSeoSettings = (data: Partial<SeoSettings>) => {
    setSeoSettings((prev) => ({ ...prev, ...data }));
    logActivity('Updated SEO Meta', 'SEO', 'Modified meta titles, tags or robots configuration');
  };

  // Leadership CRUD
  const addLeader = (item: LeaderProfile) => {
    setLeadership((prev) => [...prev, item]);
    logActivity('Added Leader', 'Leadership', `Added new leadership member: ${item.name}`);
  };

  const updateLeader = (id: string, data: Partial<LeaderProfile>) => {
    setLeadership((prev) => prev.map((l) => (l.id === id ? { ...l, ...data } : l)));
    logActivity('Updated Leader', 'Leadership', `Updated leadership member profile #${id}`);
  };

  const deleteLeader = (id: string) => {
    setLeadership((prev) => prev.filter((l) => l.id !== id));
    logActivity('Deleted Leader', 'Leadership', `Removed leadership member #${id}`, 'warning');
  };

  const reorderLeaders = (items: LeaderProfile[]) => {
    setLeadership(items);
    logActivity('Reordered Leaders', 'Leadership', 'Updated display hierarchy order for leaders');
  };

  // Teachers CRUD
  const addTeacher = (item: TeacherProfile) => {
    setTeachers((prev) => [...prev, item]);
    setDoc(doc(db, 'teachers', item.id), item).catch((err) => {
      handleFirestoreError(err, OperationType.CREATE, `teachers/${item.id}`);
    });
    logActivity('Added Teacher', 'Teachers', `Added teacher profile: ${item.name}`);
  };

  const updateTeacher = (id: string, data: Partial<TeacherProfile>) => {
    let updatedTeacher: TeacherProfile | undefined;
    setTeachers((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          updatedTeacher = { ...t, ...data };
          return updatedTeacher;
        }
        return t;
      })
    );
    if (updatedTeacher) {
      setDoc(doc(db, 'teachers', id), updatedTeacher).catch((err) => {
        handleFirestoreError(err, OperationType.UPDATE, `teachers/${id}`);
      });
    }
    logActivity('Updated Teacher', 'Teachers', `Updated teacher profile #${id}`);
  };

  const deleteTeacher = (id: string) => {
    setTeachers((prev) => prev.filter((t) => t.id !== id));
    deleteDoc(doc(db, 'teachers', id)).catch((err) => {
      handleFirestoreError(err, OperationType.DELETE, `teachers/${id}`);
    });
    logActivity('Deleted Teacher', 'Teachers', `Deleted teacher #${id}`, 'warning');
  };

  // Program update
  const updateProgram = (id: string, data: Partial<AcademicGrade>) => {
    setPrograms((prev) => prev.map((p) => (p.id === id || p.grade === id ? { ...p, ...data } : p)));
    logActivity('Updated Academic Program', 'Programs', `Updated CBC grade program curriculum`);
  };

  // Applications CRUD
  const addApplication = (app: Omit<ApplicationRecord, 'id' | 'refNumber' | 'submissionDate'>) => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newApp: ApplicationRecord = {
      ...app,
      id: `app-${Date.now()}`,
      refNumber: `EIA-2026-${randomNum}`,
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };
    setApplications((prev) => [newApp, ...prev]);
    logActivity('Received Online Application', 'Applications', `New application for ${newApp.studentName} (${newApp.refNumber})`, 'success');
    
    // Sync with Firestore
    setDoc(doc(db, 'applications', newApp.id), newApp).catch((err) => {
      handleFirestoreError(err, OperationType.CREATE, `applications/${newApp.id}`);
    });

    return newApp;
  };

  const updateApplicationStatus = (id: string, status: ApplicationRecord['status'], notes?: string) => {
    let updatedApp: ApplicationRecord | undefined;
    setApplications((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          updatedApp = { ...a, status, notes: notes !== undefined ? notes : a.notes };
          return updatedApp;
        }
        return a;
      })
    );
    if (updatedApp) {
      setDoc(doc(db, 'applications', id), updatedApp).catch((err) => {
        handleFirestoreError(err, OperationType.UPDATE, `applications/${id}`);
      });
    }
    logActivity('Updated Application Status', 'Applications', `Changed application #${id} status to ${status}`, 'info');
  };

  const deleteApplication = (id: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== id));
    deleteDoc(doc(db, 'applications', id)).catch((err) => {
      handleFirestoreError(err, OperationType.DELETE, `applications/${id}`);
    });
    logActivity('Deleted Application', 'Applications', `Removed application record #${id}`, 'danger');
  };

  // Gallery CRUD
  const addGalleryItem = (item: GalleryItem) => {
    setGallery((prev) => [item, ...prev]);
    logActivity('Added Gallery Image', 'Gallery', `Added new image: ${item.title}`);
  };

  const updateGalleryItem = (id: string, data: Partial<GalleryItem>) => {
    setGallery((prev) => prev.map((g) => (g.id === id ? { ...g, ...data } : g)));
    logActivity('Updated Gallery Image', 'Gallery', `Updated image #${id}`);
  };

  const deleteGalleryItem = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    logActivity('Deleted Gallery Image', 'Gallery', `Removed image #${id}`, 'warning');
  };

  // Media Library CRUD
  const addMediaItem = (item: MediaItem) => {
    setMediaLibrary((prev) => [item, ...prev]);
    logActivity('Uploaded Media File', 'Media Library', `Uploaded asset ${item.name}`);
  };

  const deleteMediaItem = (id: string) => {
    setMediaLibrary((prev) => prev.filter((m) => m.id !== id));
    logActivity('Deleted Media File', 'Media Library', `Deleted media asset #${id}`);
  };

  // News CRUD
  const addNews = (item: NewsItem) => {
    setNews((prev) => [item, ...prev]);
    logActivity('Created News Article', 'News', `Created article: ${item.title}`);
  };

  const updateNews = (id: string, data: Partial<NewsItem>) => {
    setNews((prev) => prev.map((n) => (n.id === id ? { ...n, ...data } : n)));
    logActivity('Updated News Article', 'News', `Updated article #${id}`);
  };

  const deleteNews = (id: string) => {
    setNews((prev) => prev.filter((n) => n.id !== id));
    logActivity('Deleted News Article', 'News', `Deleted news article #${id}`, 'warning');
  };

  // Events CRUD
  const addEvent = (item: SchoolEvent) => {
    setEvents((prev) => [item, ...prev]);
    logActivity('Created School Event', 'Events', `Created event: ${item.title}`);
  };

  const updateEvent = (id: string, data: Partial<SchoolEvent>) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)));
    logActivity('Updated School Event', 'Events', `Updated event #${id}`);
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    logActivity('Deleted School Event', 'Events', `Deleted event #${id}`, 'warning');
  };

  // Downloads CRUD
  const addDownload = (item: DownloadDoc) => {
    setDownloads((prev) => [item, ...prev]);
    logActivity('Added Download Document', 'Downloads', `Added document: ${item.title}`);
  };

  const updateDownload = (id: string, data: Partial<DownloadDoc>) => {
    setDownloads((prev) => prev.map((d) => (d.id === id ? { ...d, ...data } : d)));
    logActivity('Updated Download Document', 'Downloads', `Replaced document #${id}`);
  };

  const deleteDownload = (id: string) => {
    setDownloads((prev) => prev.filter((d) => d.id !== id));
    logActivity('Deleted Download Document', 'Downloads', `Removed document #${id}`, 'warning');
  };

  // Testimonials CRUD
  const addTestimonial = (item: Testimonial) => {
    setTestimonials((prev) => [item, ...prev]);
    logActivity('Added Testimonial', 'Testimonials', `Added testimonial by ${item.name}`);
  };

  const updateTestimonial = (id: string, data: Partial<Testimonial>) => {
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
    logActivity('Updated Testimonial', 'Testimonials', `Updated testimonial #${id}`);
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    logActivity('Deleted Testimonial', 'Testimonials', `Removed testimonial #${id}`);
  };

  // Achievements CRUD
  const addAchievement = (item: Achievement) => {
    setAchievements((prev) => [item, ...prev]);
    logActivity('Added Achievement', 'Achievements', `Added award: ${item.title}`);
  };

  const updateAchievement = (id: string, data: Partial<Achievement>) => {
    setAchievements((prev) => prev.map((a) => (a.id === id ? { ...a, ...data } : a)));
    logActivity('Updated Achievement', 'Achievements', `Updated achievement #${id}`);
  };

  const deleteAchievement = (id: string) => {
    setAchievements((prev) => prev.filter((a) => a.id !== id));
    logActivity('Deleted Achievement', 'Achievements', `Deleted achievement #${id}`);
  };

  // Users CRUD
  const addUser = (item: CmsUser) => {
    setUsers((prev) => [...prev, item]);
    logActivity('Created Admin User', 'Users', `Created admin account for ${item.name} (${item.role})`);
  };

  const updateUser = (id: string, data: Partial<CmsUser>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...data } : u)));
    logActivity('Updated Admin User', 'Users', `Updated user permissions for #${id}`);
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    logActivity('Deleted Admin User', 'Users', `Removed admin account #${id}`, 'warning');
  };

  // Backup & Restore
  const createBackup = (): BackupRecord => {
    const backupData = {
      timestamp: new Date().toISOString(),
      schoolInfo,
      homepageSettings,
      websiteSettings,
      seoSettings,
      leadership,
      teachers,
      programs,
      applications,
      gallery,
      mediaLibrary,
      news,
      events,
      downloads,
      testimonials,
      achievements,
      users
    };

    const jsonStr = JSON.stringify(backupData, null, 2);
    const sizeKB = Math.round(jsonStr.length / 1024);

    const newBackup: BackupRecord = {
      id: `bk-${Date.now()}`,
      filename: `eia_cms_backup_${new Date().toISOString().split('T')[0]}.json`,
      timestamp: new Date().toLocaleString(),
      size: `${sizeKB} KB`,
      createdBy: currentAdmin.name
    };

    setBackups((prev) => [newBackup, ...prev]);
    logActivity('Created Manual Backup', 'Backup', `Generated system snapshot (${newBackup.filename})`, 'success');

    // Trigger browser file download
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = newBackup.filename;
    a.click();
    URL.revokeObjectURL(url);

    return newBackup;
  };

  const restoreBackup = (backupContentJson: string): boolean => {
    try {
      const parsed = JSON.parse(backupContentJson);
      if (parsed.schoolInfo) setSchoolInfo(parsed.schoolInfo);
      if (parsed.homepageSettings) setHomepageSettings(parsed.homepageSettings);
      if (parsed.websiteSettings) setWebsiteSettings(parsed.websiteSettings);
      if (parsed.seoSettings) setSeoSettings(parsed.seoSettings);
      if (parsed.leadership) setLeadership(parsed.leadership);
      if (parsed.teachers) setTeachers(parsed.teachers);
      if (parsed.programs) setPrograms(parsed.programs);
      if (parsed.applications) setApplications(parsed.applications);
      if (parsed.gallery) setGallery(parsed.gallery);
      if (parsed.mediaLibrary) setMediaLibrary(parsed.mediaLibrary);
      if (parsed.news) setNews(parsed.news);
      if (parsed.events) setEvents(parsed.events);
      if (parsed.downloads) setDownloads(parsed.downloads);
      if (parsed.testimonials) setTestimonials(parsed.testimonials);
      if (parsed.achievements) setAchievements(parsed.achievements);

      logActivity('Restored System Backup', 'Backup', 'Restored complete database from uploaded backup snapshot', 'warning');
      return true;
    } catch (e) {
      console.error('Backup restore error:', e);
      return false;
    }
  };

  const exportCmsBackup = (): string => {
    const backupData = {
      timestamp: new Date().toISOString(),
      schoolInfo,
      homepageSettings,
      websiteSettings,
      seoSettings,
      leadership,
      teachers,
      programs,
      applications,
      gallery,
      mediaLibrary,
      news,
      events,
      downloads,
      testimonials,
      achievements,
      users
    };
    return JSON.stringify(backupData, null, 2);
  };

  const importCmsBackup = (backupContentJson: string): boolean => {
    return restoreBackup(backupContentJson);
  };

  const resetToDefaults = () => {
    localStorage.clear();
    setSchoolInfo(SCHOOL_INFO);
    setHomepageSettings(INITIAL_HOMEPAGE_SETTINGS);
    setWebsiteSettings(INITIAL_WEBSITE_SETTINGS);
    setSeoSettings(INITIAL_SEO_SETTINGS);
    setLeadership(LEADERSHIP_PROFILES.map((l, idx) => ({ ...l, featured: true, displayOrder: idx + 1, status: 'published' })));
    setTeachers(INITIAL_TEACHERS);
    setPrograms(INITIAL_PROGRAMS);
    setApplications(INITIAL_APPLICATIONS);
    setGallery(GALLERY_ITEMS);
    setMediaLibrary(INITIAL_MEDIA_LIBRARY);
    setNews(NEWS_ITEMS.map((n) => ({ ...n, status: 'published' })));
    setEvents(UPCOMING_EVENTS);
    setDownloads(DOWNLOAD_DOCUMENTS);
    setTestimonials(TESTIMONIALS);
    setAchievements(INITIAL_ACHIEVEMENTS);
    setUsers(INITIAL_USERS);
    setActivityLogs(INITIAL_LOGS);
    setBackups(INITIAL_BACKUPS);
    logActivity('Reset Database to Defaults', 'Settings', 'Restored factory default data', 'danger');
  };

  return (
    <CmsContext.Provider
      value={{
        schoolInfo,
        homepageSettings,
        websiteSettings,
        seoSettings,
        leadership,
        teachers,
        programs,
        applications,
        gallery,
        mediaLibrary,
        news,
        events,
        downloads,
        testimonials,
        achievements,
        adminUsers: users,
        users,
        activityLogs,
        backups,
        currentAdmin,

        updateSchoolInfo,
        updateHomepageSettings,
        updateWebsiteSettings,
        updateSeoSettings,
        addLeader,
        updateLeader,
        deleteLeader,
        reorderLeaders,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        updateProgram,
        addApplication,
        updateApplicationStatus,
        deleteApplication,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        addMediaItem,
        deleteMediaItem,
        addNews,
        updateNews,
        deleteNews,
        addEvent,
        updateEvent,
        deleteEvent,
        addDownload,
        updateDownload,
        deleteDownload,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        addAchievement,
        updateAchievement,
        deleteAchievement,
        addUser,
        updateUser,
        deleteUser,
        createBackup,
        restoreBackup,
        exportCmsBackup,
        importCmsBackup,
        logActivity,
        resetToDefaults
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export const useCms = () => {
  const context = useContext(CmsContext);
  if (!context) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return context;
};
