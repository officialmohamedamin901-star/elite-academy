import {
  LeaderProfile,
  AcademicGrade,
  GalleryItem,
  NewsItem,
  SchoolEvent,
  DownloadDoc,
  Testimonial,
  FeeItem,
  FAQItem
} from '../types';

export const SCHOOL_INFO = {
  name: "Elite Integrated Academy",
  tagline: "Nurturing Intellectual Excellence, Character & Moral Integrity",
  location: "School Road, Wajir Town, Wajir County, Kenya",
  poBox: "P.O. Box 248-70200, Wajir, Kenya",
  phonePrimary: "+254 722 000 111",
  phoneSecondary: "+254 733 222 333",
  whatsappNumber: "+254722000111",
  emailInfo: "info@eliteacademy.ac.ke",
  emailAdmissions: "admissions@eliteacademy.ac.ke",
  motto: "Knowledge, Faith & Virtuous Leadership",
  vision: "To be a premier center of holistic basic education in Northern Kenya, blending the Kenya Competency-Based Curriculum (CBC) with moral values and technological literacy.",
  mission: "To provide an inclusive, stimulating, and safe learning environment where every learner develops critical thinking, digital skills, moral integrity, and leadership capabilities.",
  coreValues: [
    { title: "Excellence", description: "striving for the highest academic and personal standards in every endeavor." },
    { title: "Integrity", description: "fostering honesty, transparent ethics, and strong moral character." },
    { title: "Innovation", description: "embracing modern technology, practical CBC projects, and creative problem solving." },
    { title: "Inclusivity", description: "respecting diverse backgrounds and nurturing each child's unique talents." },
    { title: "Community Leadership", description: "instilling responsibility and civic duty toward Wajir and Kenya at large." }
  ],
  stats: {
    yearsExcellence: 14,
    enrolledStudents: 680,
    certifiedTeachers: 38,
    nationalPassRate: 98.4,
    cbcProjectsCompleted: 420,
    graduatesJoinedTopHighSchools: 520
  }
};

export const LEADERSHIP_PROFILES: LeaderProfile[] = [
  {
    id: "founder",
    name: "Dr. Abdiwahab Mohamed, PhD",
    role: "Founder & Chairman",
    category: "executive",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    qualification: "PhD in Education Management, MA in Public Policy",
    experience: "22+ Years in Educational Governance & Community Development",
    bio: "Dr. Abdiwahab established Elite Integrated Academy in 2012 with a visionary mandate: to provide children in Wajir County access to world-class basic education without having to travel to distant capital cities. His passion for quality CBC delivery and digital literacy has positioned Elite as a beacon of academic success in Northern Kenya.",
    quote: "Our vision is not merely to teach syllabus content, but to build confident, morally upright, and digitally empowered future leaders of Kenya.",
    email: "chairman@eliteacademy.ac.ke",
    achievements: [
      "Awarded Outstanding Educational Pioneer in Wajir County (2021)",
      "Spearheaded Northern Kenya ICT in Schools Initiative",
      "Built Elite's state-of-the-art Solar Powered Computer Lab"
    ]
  },
  {
    id: "headteacher",
    name: "Mr. Hassan Ibrahim Noor",
    role: "Headteacher (Principal)",
    category: "executive",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    qualification: "B.Ed (Arts) - University of Nairobi, Higher Diploma in Educational Leadership",
    experience: "18 Years in Primary & Junior School Administration",
    bio: "Mr. Hassan Noor leads the daily academic and pedagogical management of Elite Integrated Academy. An expert in Kenya's Competency-Based Curriculum (CBC), he oversees curriculum implementation, teacher development, and student welfare across PP1 through Grade 9.",
    quote: "Every child possesses a unique spark of potential. Our responsibility is to nurture that spark into a shining light of knowledge and character.",
    email: "headteacher@eliteacademy.ac.ke",
    phone: "+254 722 000 112",
    achievements: [
      "Led Elite to Top Primary School ranking in Wajir West District",
      "Certified CBC Senior Trainer by KICD",
      "Champion of Inclusive Education in Arid and Semi-Arid Lands (ASAL)"
    ]
  },
  {
    id: "deputy-head",
    name: "Mrs. Halima Hussein Osman",
    role: "Deputy Headteacher (Academics & Discipline)",
    category: "executive",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    qualification: "M.Ed in Educational Psychology, B.Ed (Science)",
    experience: "14 Years in Guidance, Counseling & Academic Tracking",
    bio: "Mrs. Halima oversees academic quality assurance, student assessment rubrics, and discipline. She works closely with class teachers to ensure continuous formative assessment records reflect every learner's progress under the CBC framework.",
    quote: "Disciplined habits coupled with compassionate guidance create the fertile ground where academic genius grows.",
    email: "deputy@eliteacademy.ac.ke",
    achievements: [
      "Established the Academy's Peer Mentorship Program",
      "Spearheaded Girls' STEM & Robotics Club"
    ]
  },
  {
    id: "school-manager",
    name: "Mr. Osman Sheikh Ali",
    role: "School General Manager",
    category: "admin",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    qualification: "MBA in Operations Management, BSc Business Admin",
    experience: "12 Years in Educational Facility Management & Operations",
    bio: "Mr. Osman manages school infrastructure, transport logistics, dining services, security, and facility upgrades. He ensures a seamless, safe, and spotless learning environment daily.",
    quote: "Safe, modern, and serene learning infrastructure is the foundation upon which academic focus thrives.",
    email: "manager@eliteacademy.ac.ke"
  },
  {
    id: "bursar",
    name: "Ms. Amina Abdirahman",
    role: "School Bursar & Finance Officer",
    category: "admin",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    qualification: "CPA (K), Bachelor of Commerce (Finance)",
    experience: "10 Years in Financial Management & Tuition Accounting",
    bio: "Ms. Amina manages parent accounts, fee invoicing, scholarships, and school procurement with utmost transparency and financial integrity.",
    quote: "We provide clear, flexible financial structures to ensure quality education remains accessible to our families.",
    email: "accounts@eliteacademy.ac.ke",
    phone: "+254 722 000 114"
  },
  {
    id: "academic-coord",
    name: "Mr. Yusuf Korane Aden",
    role: "Academic Coordinator (Junior School)",
    category: "academic",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
    qualification: "B.Sc Mathematics & Physics, PGD in Education",
    experience: "11 Years in Secondary & Junior Secondary STEM Pedagogy",
    bio: "Mr. Yusuf coordinates the Grade 7 to Grade 9 Junior School pathways, lab practicals, pre-technical studies, and preparation for national assessments.",
    quote: "Junior Secondary is where curiosity turns into specialized career aspirations.",
    email: "junior.academic@eliteacademy.ac.ke"
  },
  {
    id: "ict-lead",
    name: "Mr. Mohamed Barre Gedi",
    role: "Head of ICT & E-Learning",
    category: "academic",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    qualification: "BSc Computer Science, Certified Coding Instructor",
    experience: "8 Years in Educational Technology",
    bio: "Mohamed introduces learners to computer fundamentals, Scratch coding, robotics, digital literacy, and internet safety starting right from Grade 1.",
    quote: "Digital literacy is no longer an option; it is the universal language of the 21st century."
  },
  {
    id: "early-years-lead",
    name: "Madam Fatuma Abdi Farah",
    role: "Lead Early Years Specialist (PP1 - PP2)",
    category: "academic",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    qualification: "Diploma in Early Childhood Development & Education (ECDE)",
    experience: "13 Years in Play-Based Foundation Learning",
    bio: "Madam Fatuma creates a joyful, stimulating, and warm early learning space where young minds discover phonics, numeracy, social skills, and motor coordination.",
    quote: "A strong early childhood foundation guarantees a lifetime of confident learning."
  }
];

export const ACADEMIC_GRADES: AcademicGrade[] = [
  {
    level: "Early Years",
    grade: "PP1 (Pre-Primary 1)",
    ageRange: "4 - 5 Years",
    description: "Gentle introduction to structured learning through play, sensory exploration, phonics sounds, and social interaction.",
    keyLearningAreas: ["Language Activities & Phonics", "Mathematical Activities", "Environmental Activities", "Psychomotor & Creative Activities", "Religious Education"],
    cbcfocus: "Exploration, communication skills, motor development, and social bonding.",
    iconName: "Baby"
  },
  {
    level: "Early Years",
    grade: "PP2 (Pre-Primary 2)",
    ageRange: "5 - 6 Years",
    description: "Building early reading confidence, basic arithmetic, creative arts, and foundational civic values.",
    keyLearningAreas: ["Reading Readiness & Storytelling", "Early Numeracy & Patterns", "Creative Arts & Music", "Hygiene & Environmental Care", "Moral & Faith Guidance"],
    cbcfocus: "Self-expression, team play, basic literacy, and problem-solving.",
    iconName: "Sparkles"
  },
  {
    level: "Primary School",
    grade: "Grade 1 - 3 (Lower Primary)",
    ageRange: "6 - 9 Years",
    description: "Developing fluent literacy in English and Kiswahili, mathematical competence, digital awareness, and practical environmental care.",
    keyLearningAreas: ["Literacy & Kiswahili / Arabic", "Mathematics & Logic", "Environmental & Hygiene Activities", "Movement, Creative & Performing Arts", "Digital Literacy Basics"],
    cbcfocus: "Communication, collaboration, critical thinking, and digital curiosity.",
    iconName: "BookOpen"
  },
  {
    level: "Primary School",
    grade: "Grade 4 - 6 (Upper Primary)",
    ageRange: "9 - 12 Years",
    description: "Deepening subject inquiry with practical science, agriculture, home science, creative arts, and community service projects.",
    keyLearningAreas: ["English & Kiswahili Language", "Mathematics", "Science & Technology", "Social Studies & Religious Studies", "Agriculture & Home Science", "Creative Arts & Music"],
    cbcfocus: "Practical experimentation, problem-solving, values, and community projects.",
    iconName: "GraduationCap"
  },
  {
    level: "Junior School",
    grade: "Grade 7 - 9 (Junior Secondary)",
    ageRange: "12 - 15 Years",
    description: "Comprehensive Junior School curriculum preparing learners for STEM, Social Sciences, Arts, and Sports pathways in Senior High.",
    keyLearningAreas: [
      "Mathematics & Integrated Science",
      "Health Education & Physical Education",
      "Social Studies & Life Skills",
      "Pre-Technical Studies & Computer Studies",
      "Agriculture & Nutrition",
      "Creative Arts & Sports",
      "Religious Studies (IRE / CRE)"
    ],
    cbcfocus: "Career pathway orientation, lab research, pre-technical projects, and digital coding.",
    iconName: "Cpu"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Modern Science & Biology Lab",
    category: "ICT Lab",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80",
    description: "Learners performing CBC practical experiments in our well-equipped science facility.",
    date: "July 2026"
  },
  {
    id: "g2",
    title: "Solar-Powered Computer & E-Learning Center",
    category: "ICT Lab",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
    description: "Grade 6 students learning digital skills and introductory coding on fast internet.",
    date: "June 2026"
  },
  {
    id: "g3",
    title: "Spacious & Well-Ventilated Classrooms",
    category: "Classrooms",
    imageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
    description: "Ergonomic furniture and digital smart screens designed for active student participation.",
    date: "May 2026"
  },
  {
    id: "g4",
    title: "Annual Sports Day & Athletics Championship",
    category: "Sports",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80",
    description: "Students demonstrating teamwork, agility, and sportsmanship on our green pitch.",
    date: "March 2026"
  },
  {
    id: "g5",
    title: "Junior School Graduation Ceremony",
    category: "Graduation",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=80",
    description: "Celebrating our top achievers transitioning with exemplary grades.",
    date: "November 2025"
  },
  {
    id: "g6",
    title: "Well-Stocked Resource Library",
    category: "Library",
    imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80",
    description: "Over 5,000 reference books, storybooks, and quiet study reading nooks.",
    date: "February 2026"
  },
  {
    id: "g7",
    title: "CBC Agriculture & Environmental Project Field",
    category: "CBC Projects",
    imageUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80",
    description: "Learners demonstrating sustainable drip irrigation and vegetable cultivation in Wajir.",
    date: "April 2026"
  },
  {
    id: "g8",
    title: "Early Years Interactive Play Park",
    category: "Playground",
    imageUrl: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=1000&q=80",
    description: "Safe, cushioned play apparatus fostering physical coordination and joyful social interaction.",
    date: "January 2026"
  },
  {
    id: "g9",
    title: "School Main Administration & Courtyard",
    category: "Building",
    imageUrl: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1000&q=80",
    description: "Serene, shaded architecture tailored for Wajir's climate with lush greenery.",
    date: "August 2026"
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    title: "Elite Academy Crowned County Champions in National Music & Drama Festival",
    category: "School News",
    date: "August 2, 2026",
    author: "Academic Office",
    summary: "Our Junior School Creative Arts team qualified for the National Drama Finals in Nairobi after winning first place in Wajir County.",
    content: "The Elite Integrated Academy creative troupe delivered an unforgettable performance blending traditional cultural storytelling, modern poetry, and choral music centered on environment conservation and civic integrity.",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    readTime: "3 min read",
    featured: true
  },
  {
    id: "news-2",
    title: "Launch of New Solar-Powered Science & Robotics Laboratory",
    category: "CBC Update",
    date: "July 20, 2026",
    author: "Head of ICT",
    summary: "Elite Academy expands its STEM footprint with 30 high-spec computers, 3D printing equipment, and automated science workstations.",
    content: "In alignment with the KICD Junior Secondary STEM guidelines, Elite Academy has commissioned a brand-new facility dedicated to hands-on practicals in physics, biology, chemistry, and introductory robotics.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    readTime: "4 min read",
    featured: true
  },
  {
    id: "news-3",
    title: "Term III 2026 Admissions Now Open for PP1 to Grade 8",
    category: "Announcement",
    date: "July 10, 2026",
    author: "Admissions Office",
    summary: "Parents seeking placement for the upcoming term are invited to schedule campus tours and submit online enrollment applications early.",
    content: "Due to limited seat availability in our Junior Secondary classes, the management encourages prospective parents to apply online or visit the school campus during working hours.",
    imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    readTime: "2 min read",
    featured: false
  },
  {
    id: "news-4",
    title: "Grade 6 CBC Agriculture Exhibition Showcases Local Water Harvesting Innovations",
    category: "CBC Update",
    date: "June 28, 2026",
    author: "Agriculture Department",
    summary: "Our Grade 6 learners presented low-cost drip irrigation systems suitable for arid climates like Wajir County.",
    content: "Parents and community leaders attended the interactive agricultural fair where learners demonstrated how recycled plastic containers can sustain kitchen gardens in semi-arid regions.",
    imageUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6eb23659?auto=format&fit=crop&w=800&q=80",
    readTime: "3 min read",
    featured: false
  }
];

export const UPCOMING_EVENTS: SchoolEvent[] = [
  {
    id: "ev-1",
    title: "Annual Parents & Academic Consultative Day",
    date: "August 18, 2026",
    time: "8:30 AM - 1:00 PM",
    location: "Main Assembly Pavilion",
    category: "Parents",
    description: "One-on-one progress review meetings between parents and class teachers for Term II performance rubrics."
  },
  {
    id: "ev-2",
    title: "Junior School Inter-House Science & Innovation Fair",
    date: "September 04, 2026",
    time: "9:00 AM - 3:30 PM",
    location: "Science & ICT Center",
    category: "Academic",
    description: "Students pitch innovative engineering, coding, and environmental solutions to an expert panel."
  },
  {
    id: "ev-3",
    title: "Wajir County Inter-School Athletics Championship",
    date: "September 22, 2026",
    time: "8:00 AM - 4:00 PM",
    location: "Wajir Green Stadium",
    category: "Sports",
    description: "Elite Academy track and field athletes represent the academy in 100m, relay, soccer, and volleyball events."
  },
  {
    id: "ev-4",
    title: "Quran Recitation & Moral Character Festival",
    date: "October 12, 2026",
    time: "9:00 AM - 2:00 PM",
    location: "School Auditorium",
    category: "Cultural",
    description: "Celebrating student achievements in Quranic memorization, Arabic literacy, and community ethics."
  }
];

export const DOWNLOAD_DOCUMENTS: DownloadDoc[] = [
  {
    id: "doc-1",
    title: "Elite Academy Comprehensive School Prospectus 2026",
    category: "Admissions",
    fileType: "PDF",
    fileSize: "3.4 MB",
    dateUpdated: "Jan 2026",
    description: "Full guide to our philosophy, CBC curriculum delivery, campus facilities, and extracurricular clubs."
  },
  {
    id: "doc-2",
    title: "Official Fee Structure & Payment Guidelines (Term I - III)",
    category: "Fees",
    fileType: "PDF",
    fileSize: "1.2 MB",
    dateUpdated: "May 2026",
    description: "Itemized breakdown of tuition fees, activity levies, bus transport routes, and MPESA/Bank details."
  },
  {
    id: "doc-3",
    title: "Student Enrollment & Admission Application Form",
    category: "Admissions",
    fileType: "PDF",
    fileSize: "850 KB",
    dateUpdated: "Jun 2026",
    description: "Printable enrollment form required for manual submissions at the admissions registry."
  },
  {
    id: "doc-4",
    title: "Official Academic Calendar & Term Dates 2026",
    category: "Academic",
    fileType: "PDF",
    fileSize: "620 KB",
    dateUpdated: "Jan 2026",
    description: "Key term dates, midterm breaks, examination windows, and holiday schedules."
  },
  {
    id: "doc-5",
    title: "School Uniform Specifications & Dress Code Guide",
    category: "Uniform",
    fileType: "PDF",
    fileSize: "1.8 MB",
    dateUpdated: "Mar 2026",
    description: "Detailed photo guide of our official Chocolate Brown & Caramel uniform, sportswear, and footwear rules."
  },
  {
    id: "doc-6",
    title: "Child Safeguarding, Anti-Bullying & Code of Conduct",
    category: "Policies",
    fileType: "PDF",
    fileSize: "2.1 MB",
    dateUpdated: "Feb 2026",
    description: "Our zero-tolerance policy on bullying, learner safety protocols, and parent-school partnership agreement."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Eng. Ahmed Hassan Mohamud",
    role: "Parent",
    relationship: "Father of Grade 4 & Grade 7 Learners",
    comment: "Enrolling my children at Elite Integrated Academy was the best decision I made. The blend of rigorous CBC academics with moral discipline and modern computer literacy in Wajir is unmatched.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5
  },
  {
    id: "t2",
    name: "Dr. Zainab Abdullahi Ali",
    role: "Parent",
    relationship: "Mother of PP2 Learner",
    comment: "The teachers in Early Years are incredibly patient and warm. My daughter speaks fluent English and Kiswahili, counts confidently, and looks forward to going to school every single morning!",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    rating: 5
  },
  {
    id: "t3",
    name: "Subane Mohamed Abdi",
    role: "Alumni",
    relationship: "Class of 2022 (Now in Alliance Girls High School)",
    comment: "Elite Academy gave me the foundation I needed. The science labs, debate club, and dedicated guidance from Mr. Hassan helped me excel in my national examinations.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5
  },
  {
    id: "t4",
    name: "Hon. Ibrahim Korane",
    role: "Parent",
    relationship: "Father of Grade 8 Junior Secondary Learner",
    comment: "The Junior Secondary facilities at Elite are top-notch. The computer laboratory, physics experiments, and sports programs rival prestigious schools in Nairobi.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    rating: 5
  }
];

export const FEE_SCHEDULE: FeeItem[] = [
  {
    gradeRange: "PP1 - PP2 (Early Years)",
    tuitionFeePerTerm: 14500,
    admissionFeeOnce: 2500,
    activityFeePerTerm: 1500,
    ictLabFeePerTerm: 1000
  },
  {
    gradeRange: "Grade 1 - 3 (Lower Primary)",
    tuitionFeePerTerm: 17500,
    admissionFeeOnce: 3000,
    activityFeePerTerm: 2000,
    ictLabFeePerTerm: 1500
  },
  {
    gradeRange: "Grade 4 - 6 (Upper Primary)",
    tuitionFeePerTerm: 21000,
    admissionFeeOnce: 3000,
    activityFeePerTerm: 2500,
    ictLabFeePerTerm: 2000
  },
  {
    gradeRange: "Grade 7 - 9 (Junior Secondary)",
    tuitionFeePerTerm: 26500,
    admissionFeeOnce: 3500,
    activityFeePerTerm: 3000,
    ictLabFeePerTerm: 2500
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Where is Elite Integrated Academy located?",
    answer: "We are situated along School Road in Wajir Town, Wajir County, Kenya. Our serene campus is easily accessible with dedicated school transport available across main residential neighborhoods.",
    category: "General"
  },
  {
    question: "Is Elite Integrated Academy accredited by the Ministry of Education?",
    answer: "Yes. Elite Integrated Academy is fully registered and accredited by the Ministry of Education, Kenya, and compliant with all National Competency-Based Curriculum (CBC) assessment standards.",
    category: "General"
  },
  {
    question: "What grades do you offer?",
    answer: "We offer complete basic education starting from Pre-Primary 1 (PP1) and Pre-Primary 2 (PP2) in Early Years, Grade 1 through Grade 6 in Primary School, up to Grade 7, Grade 8, and Grade 9 in Junior Secondary School.",
    category: "Curriculum"
  },
  {
    question: "How does the school implement the CBC curriculum?",
    answer: "We emphasize learner-centered experiential learning, practical science experiments, digital computer literacy, community service learning, and continuous formative assessment rubrics, supported by trained CBC teachers.",
    category: "Curriculum"
  },
  {
    question: "What documents are required for new student admissions?",
    answer: "Required documents include: Copy of Child's Official Birth Certificate, Copy of Parent/Guardian National ID/Passport, 2 Passport-sized Photographs, Learner's Assessment Progress Report/Transfer Letter from previous school, and completed Medical Form.",
    category: "Admissions"
  },
  {
    question: "Does the academy provide school transport and hot lunch?",
    answer: "Yes. We operate a fleet of safe, well-maintained school buses covering major routes in Wajir Town. We also provide a clean, nutritious hot lunch prepared under strict hygiene standards.",
    category: "Transport & Meals"
  },
  {
    question: "What are the school office hours for inquiries and visits?",
    answer: "Our administrative office is open Monday to Friday from 7:30 AM to 4:30 PM, and Saturday from 8:30 AM to 12:30 PM. Campus tours are welcomed with prior booking.",
    category: "General"
  }
];
