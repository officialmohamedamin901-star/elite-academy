export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'leadership'
  | 'gallery'
  | 'student-life'
  | 'news'
  | 'downloads'
  | 'contact'
  | 'cms'
  | 'not-found';

export type CmsSectionId =
  | 'dashboard'
  | 'homepage'
  | 'leadership'
  | 'teachers'
  | 'programs'
  | 'admissions'
  | 'applications'
  | 'gallery'
  | 'news'
  | 'events'
  | 'downloads'
  | 'testimonials'
  | 'achievements'
  | 'statistics'
  | 'contact'
  | 'media-library'
  | 'seo'
  | 'website-settings'
  | 'users'
  | 'security'
  | 'backup'
  | 'activity-logs';

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  category: 'executive' | 'academic' | 'admin' | 'support';
  image: string;
  qualification: string;
  experience: string;
  bio: string;
  quote?: string;
  email?: string;
  phone?: string;
  achievements?: string[];
  featured?: boolean;
  displayOrder?: number;
  status?: 'published' | 'draft' | 'hidden';
}

export interface TeacherProfile {
  id: string;
  name: string;
  photo: string;
  grade: string;
  subject: string;
  bio: string;
  qualification: string;
  experience: string;
  displayOrder: number;
  activeStatus: boolean;
}

export interface AcademicGrade {
  id?: string;
  level: 'Early Years' | 'Primary School' | 'Junior School';
  grade: string;
  ageRange: string;
  description: string;
  keyLearningAreas: string[];
  cbcfocus: string;
  iconName: string;
  imageUrl?: string;
  activities?: string[];
  objectives?: string[];
  hidden?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  url?: string;
  description: string;
  caption?: string;
  date: string;
  featured?: boolean;
  hidden?: boolean;
  altText?: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  category: string;
  fileSize: string;
  uploadedAt: string;
  altText: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Announcement' | 'School News' | 'CBC Update' | 'Academic' | 'Sports';
  date: string;
  author: string;
  summary: string;
  content: string;
  imageUrl: string;
  readTime: string;
  featured?: boolean;
  status?: 'published' | 'draft' | 'scheduled';
  scheduledDate?: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Academic' | 'Sports' | 'Cultural' | 'Parents' | 'Holiday';
  description: string;
  bannerImage?: string;
  registrationLink?: string;
  hidden?: boolean;
  status?: string;
}

export interface DownloadDoc {
  id: string;
  title: string;
  category: 'Admissions' | 'Fees' | 'Academic' | 'Policies' | 'Uniform';
  fileType: 'PDF' | 'DOCX';
  fileSize: string;
  dateUpdated?: string;
  updatedDate?: string;
  downloadsCount?: number;
  description: string;
  fileUrl?: string;
  status?: 'published' | 'draft' | 'hidden';
  hidden?: boolean;
}

export interface Testimonial {
  id: string;
  name?: string;
  parentName?: string;
  role: 'Parent' | 'Student' | 'Alumni' | string;
  relationship?: string;
  comment?: string;
  quote?: string;
  avatar: string;
  rating: number;
  studentGrade?: string;
  approved?: boolean;
  featured?: boolean;
  hidden?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  year: string;
  category: 'Academic' | 'Sports' | 'Robotics' | 'Community' | 'Cultural';
  description: string;
  icon?: string;
  featured?: boolean;
}

export interface FeeItem {
  gradeRange: string;
  tuitionFeePerTerm: number;
  admissionFeeOnce: number;
  activityFeePerTerm: number;
  ictLabFeePerTerm: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'Admissions' | 'Curriculum' | 'Transport & Meals';
}

export interface ApplicationRecord {
  id: string;
  refNumber: string;
  studentName: string;
  dateOfBirth?: string;
  gender?: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  gradeApplied: string;
  previousSchool?: string;
  status: 'Pending' | 'Approved' | 'Under Review' | 'Rejected';
  submissionDate: string;
  notes?: string;
  needsTransport?: boolean;
  needsLunch?: boolean;
}

export interface HomepageSettings {
  schoolName: string;
  schoolLogoUrl: string;
  faviconUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
  heroImages: string[];
  heroVideoUrl: string;
  principalWelcomeText: string;
  principalName: string;
  principalTitle: string;
  principalPhotoUrl: string;
  sectionOrder: string[];
  sectionVisibility: Record<string, boolean>;
}

export interface WebsiteSettings {
  motto: string;
  mission: string;
  vision: string;
  themePrimaryColor: string;
  themeAccentColor: string;
  fontFamily: string;
  footerText: string;
  contactAddress: string;
  googleMapsEmbedUrl: string;
  sectionVisibility: Record<string, boolean>;
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogImageUrl: string;
  twitterHandle: string;
  canonicalUrl: string;
  robotsTxt: string;
  structuredDataJson: string;
}

export interface CmsUser {
  id: string;
  name: string;
  username: string;
  email: string;
  role: 'Administrator' | 'Editor' | 'Admissions Officer' | 'News Editor';
  avatar: string;
  status: 'Active' | 'Inactive';
  lastLogin: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  module: string;
  user: string;
  timestamp: string;
  details: string;
  type: 'info' | 'success' | 'warning' | 'danger';
}

export interface BackupRecord {
  id: string;
  filename: string;
  timestamp: string;
  size: string;
  createdBy: string;
}

