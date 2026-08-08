import React, { useState } from 'react';
import { PageId, LeaderProfile, GalleryItem } from '../types';
import { SCHOOL_INFO, LEADERSHIP_PROFILES, ACADEMIC_GRADES, GALLERY_ITEMS, NEWS_ITEMS, UPCOMING_EVENTS, TESTIMONIALS } from '../data/schoolData';
import { useCms } from '../context/CmsContext';
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Award,
  Users,
  ShieldCheck,
  Cpu,
  Heart,
  ChevronRight,
  Quote,
  Calendar,
  Eye,
  Star,
  UserPlus,
  PhoneCall,
  Play,
  Volume2,
  VolumeX,
  Filter
} from 'lucide-react';

interface HomeViewProps {
  setActivePage: (page: PageId) => void;
  onOpenEnrollment: () => void;
  onSelectLeader: (leaderId: string) => void;
  onOpenLightbox: (item: GalleryItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  setActivePage,
  onOpenEnrollment,
  onSelectLeader,
  onOpenLightbox
}) => {
  const { homepageSettings } = useCms();
  const { sectionVisibility, sectionOrder } = homepageSettings;

  // Hero media mode
  const [heroMode, setHeroMode] = useState<'image' | 'slideshow' | 'video'>('image');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  // Gallery filter
  const [galleryCategory, setGalleryCategory] = useState<string>('All');

  // Academic tab selector
  const [activeGradeLevel, setActiveGradeLevel] = useState<'Early Years' | 'Primary School' | 'Junior School'>('Primary School');

  const slides = [
    {
      url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=80",
      caption: "Excellence in Basic Education • CBC Accredited"
    },
    {
      url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80",
      caption: "Solar-Powered ICT Center & Robotics Laboratory"
    },
    {
      url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80",
      caption: "Building Character, Leadership & Integrity in Wajir"
    }
  ];

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const filteredGallery = galleryCategory === 'All'
    ? GALLERY_ITEMS.slice(0, 6)
    : GALLERY_ITEMS.filter(g => g.category === galleryCategory).slice(0, 6);

  const activeSectionKeys = (sectionOrder && sectionOrder.length > 0
    ? sectionOrder
    : ['hero', 'stats', 'advantages', 'principal', 'leadership', 'programs', 'life', 'gallery', 'testimonials', 'news', 'cta']
  ).filter(key => sectionVisibility?.[key] !== false);

  const renderHero = () => (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-chocolate-950 text-warm-bg pt-8">
      {/* Background Media Container */}
      <div className="absolute inset-0 z-0">
        {heroMode === 'image' && (
          <img
            src={slides[0].url}
            alt="Elite Integrated Academy Campus"
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
          />
        )}

        {heroMode === 'slideshow' && (
          <div className="relative w-full h-full">
            <img
              src={slides[slideIndex].url}
              alt="School Slideshow"
              className="w-full h-full object-cover transition-opacity duration-700"
            />
            <div className="absolute bottom-6 right-6 z-20 flex items-center space-x-2 bg-chocolate-950/80 p-2 rounded-xl backdrop-blur-md border border-gold-500/30">
              <button
                onClick={handleNextSlide}
                className="text-xs px-3 py-1 bg-caramel-500 text-white rounded-lg font-medium cursor-pointer"
              >
                Next Photo ({slideIndex + 1}/{slides.length})
              </button>
            </div>
          </div>
        )}

        {heroMode === 'video' && (
          <div className="relative w-full h-full bg-black">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80"
              alt="Video Campus Preview"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950 via-chocolate-950/50 to-transparent"></div>
            <div className="absolute top-6 right-6 z-20 flex items-center space-x-2">
              <button
                onClick={() => setIsVideoMuted(!isVideoMuted)}
                className="p-2.5 bg-chocolate-900/90 text-gold-300 rounded-full border border-gold-500/30 cursor-pointer"
                title={isVideoMuted ? "Unmute Sound" : "Mute Sound"}
              >
                {isVideoMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}

        {/* Dark Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-chocolate-950 via-chocolate-950/80 to-chocolate-950/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950 via-transparent to-chocolate-950/40"></div>
      </div>

      {/* Media Toggle Switcher in Hero corner */}
      <div className="absolute top-6 right-6 z-20 hidden md:flex items-center space-x-1.5 bg-chocolate-900/90 p-1.5 rounded-2xl border border-gold-500/30 backdrop-blur-md text-xs font-semibold animate-fade-in">
        <button
          onClick={() => setHeroMode('image')}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            heroMode === 'image' ? 'bg-gold-500 text-chocolate-950 shadow-md font-bold' : 'text-warm-bg/70 hover:text-white'
          }`}
        >
          Image
        </button>
        <button
          onClick={() => setHeroMode('slideshow')}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            heroMode === 'slideshow' ? 'bg-gold-500 text-chocolate-950 shadow-md font-bold' : 'text-warm-bg/70 hover:text-white'
          }`}
        >
          Slideshow
        </button>
        <button
          onClick={() => setHeroMode('video')}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            heroMode === 'video' ? 'bg-gold-500 text-chocolate-950 shadow-md font-bold' : 'text-warm-bg/70 hover:text-white'
          }`}
        >
          Video Tour
        </button>
      </div>

      {/* Hero Content Box */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24 w-full">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-chocolate-900/90 border border-gold-500/40 px-4 py-2 rounded-full text-xs font-semibold text-gold-300 backdrop-blur-md shadow-lg animate-fade-in">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>Leading CBC Primary & Junior Secondary School in Wajir</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-warm-bg leading-[1.12] tracking-tight animate-fade-in-delay-1">
            {homepageSettings.heroTitle || 'Shaping Confident Leaders with'} <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-caramel-300">Knowledge, Faith & Character</span>
          </h1>

          <p className="text-base sm:text-lg text-warm-bg/85 leading-relaxed font-body max-w-2xl animate-fade-in-delay-2">
            {homepageSettings.heroSubtitle || "Elite Integrated Academy provides world-class basic education in Wajir, Kenya. Combining Kenya's Competency-Based Curriculum (CBC) with state-of-the-art ICT facilities, moral discipline, and personal mentorship."}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 animate-fade-in-delay-3">
            <button
              onClick={onOpenEnrollment}
              className="px-8 py-4 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-heading font-bold text-base rounded-2xl shadow-xl hover:shadow-caramel-500/25 border border-gold-400/30 transition-all duration-300 flex items-center justify-center space-x-3 group cursor-pointer"
            >
              <UserPlus className="w-5 h-5 text-gold-200" />
              <span>{homepageSettings.primaryButtonText || 'Enroll Learner Now'}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                setActivePage('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-chocolate-900/80 hover:bg-chocolate-900 text-warm-bg font-heading font-semibold text-base rounded-2xl border border-gold-500/30 backdrop-blur-md transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <BookOpen className="w-5 h-5 text-gold-400" />
              <span>{homepageSettings.secondaryButtonText || 'Explore Our Campus'}</span>
            </button>
          </div>

          <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-medium text-warm-bg/80 border-t border-chocolate-800/60 animate-fade-in-delay-4">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>KICD CBC Syllabus</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Solar ICT & Robotics Lab</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Safe School Buses</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const renderStats = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-chocolate-900 text-gold-300 rounded-3xl p-8 sm:p-12 shadow-2xl border border-gold-500/30 grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-chocolate-800">
        <div className="text-center space-y-2 pt-4 md:pt-0">
          <div className="font-heading font-extrabold text-4xl lg:text-5xl text-gold-400 tracking-tight">
            {SCHOOL_INFO.stats.yearsExcellence}+
          </div>
          <div className="text-xs uppercase font-semibold tracking-wider text-warm-bg/80">
            Years of Academic Excellence
          </div>
        </div>

        <div className="text-center space-y-2 pt-4 md:pt-0">
          <div className="font-heading font-extrabold text-4xl lg:text-5xl text-gold-400 tracking-tight">
            {SCHOOL_INFO.stats.enrolledStudents}+
          </div>
          <div className="text-xs uppercase font-semibold tracking-wider text-warm-bg/80">
            Enrolled Learners
          </div>
        </div>

        <div className="text-center space-y-2 pt-4 md:pt-0">
          <div className="font-heading font-extrabold text-4xl lg:text-5xl text-gold-400 tracking-tight">
            {SCHOOL_INFO.stats.certifiedTeachers}
          </div>
          <div className="text-xs uppercase font-semibold tracking-wider text-warm-bg/80">
            Certified CBC Educators
          </div>
        </div>

        <div className="text-center space-y-2 pt-4 md:pt-0">
          <div className="font-heading font-extrabold text-4xl lg:text-5xl text-emerald-400 tracking-tight">
            {SCHOOL_INFO.stats.nationalPassRate}%
          </div>
          <div className="text-xs uppercase font-semibold tracking-wider text-warm-bg/80">
            National Examination Pass Rate
          </div>
        </div>
      </div>
    </section>
  );

  const renderAdvantages = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
          The Elite Advantage
        </span>
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-chocolate-900 dark:text-gold-300">
          Why Discerning Parents Choose Elite Academy
        </h2>
        <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80">
          We provide an environment where children do not just study—they flourish intellectually, morally, and socially.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            icon: Users,
            title: "Experienced & TSC Certified Teachers",
            description: "Our dedicated staff undergo continuous KICD CBC training and child educational psychology workshops to deliver inspiring lessons."
          },
          {
            icon: BookOpen,
            title: "Holistic CBC Curriculum",
            description: "Learner-centered education focusing on practical problem-solving, critical thinking, language fluency, and hands-on projects."
          },
          {
            icon: ShieldCheck,
            title: "Safe & Nurturing Campus",
            description: "Full CCTV perimeter monitoring, perimeter wall security, dedicated child protection officer, and hygienic dining amenities."
          },
          {
            icon: Cpu,
            title: "Digital ICT & Robotics Integration",
            description: "Solar-powered computer lab equipped with high-speed internet, Scratch coding tutorials, and interactive e-learning screens."
          },
          {
            icon: Heart,
            title: "Strong Moral & Faith Values",
            description: "Instilling deep respect, Islamic values, ethics, civic responsibility, and leadership qualities from early childhood."
          },
          {
            icon: Award,
            title: "Vibrant Co-Curricular Clubs",
            description: "Active robotics club, national music and drama troupe, Quranic recitation festival, debate club, and athletics."
          }
        ].map((card, idx) => {
          const IconComp = card.icon;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-soft-beige dark:bg-chocolate-800 text-caramel-600 dark:text-gold-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200 border border-gold-500/20">
                <IconComp className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-xl text-chocolate-900 dark:text-gold-300 mb-3">
                {card.title}
              </h3>
              <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );

  const renderPrincipal = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-br from-soft-beige to-warm-bg dark:from-chocolate-900 dark:to-chocolate-950 border border-gold-500/30 rounded-3xl p-8 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-sm rounded-3xl overflow-hidden shadow-2xl border-4 border-chocolate-800">
            <img
              src={homepageSettings.principalPhotoUrl || LEADERSHIP_PROFILES[1].image}
              alt={homepageSettings.principalName || "Headteacher Mr. Hassan Noor"}
              className="w-full h-96 object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="font-heading font-bold text-lg">{homepageSettings.principalName || LEADERSHIP_PROFILES[1].name}</div>
              <div className="text-xs text-gold-300">{homepageSettings.principalTitle || LEADERSHIP_PROFILES[1].role}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
            <span>Principal's Welcome</span>
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-chocolate-900 dark:text-gold-300 leading-tight">
            "Welcome to Elite Integrated Academy—Where Every Child's Potential is Honored"
          </h2>

          <div className="space-y-4 text-sm text-chocolate-800/90 dark:text-warm-bg/85 leading-relaxed font-body">
            <p>
              {homepageSettings.principalWelcomeText || 'Assalamu Alaikum and a very warm welcome to Elite Integrated Academy. As the Headteacher, it is my privilege to guide an educational institution dedicated to academic rigor, moral integrity, and modern technological readiness in Wajir County.'}
            </p>
          </div>

          <div className="p-4 bg-white/80 dark:bg-chocolate-950 rounded-2xl border border-gold-500/20 italic text-sm text-chocolate-900 dark:text-gold-200">
            "{LEADERSHIP_PROFILES[1].quote}"
          </div>

          <div className="pt-2 flex items-center space-x-4">
            <div>
              <div className="font-heading font-bold text-chocolate-900 dark:text-gold-300">{homepageSettings.principalName || 'Mr. Hassan Ibrahim Noor'}</div>
              <div className="text-xs text-caramel-600 dark:text-caramel-400">{homepageSettings.principalTitle || 'Headteacher / Principal'}</div>
            </div>

            <button
              onClick={() => onSelectLeader(LEADERSHIP_PROFILES[1].id)}
              className="px-4 py-2 bg-chocolate-800 hover:bg-chocolate-900 text-gold-300 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Read Full Profile
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  const renderLeadership = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest block mb-1">
            Governance & Management
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-chocolate-900 dark:text-gold-300">
            Meet Our Leadership & Executives
          </h2>
        </div>

        <button
          onClick={() => {
            setActivePage('leadership');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center space-x-2 text-sm font-semibold text-caramel-600 dark:text-gold-400 hover:underline cursor-pointer"
        >
          <span>View All Staff & Educators</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {LEADERSHIP_PROFILES.slice(0, 4).map((leader) => (
          <div
            key={leader.id}
            onClick={() => onSelectLeader(leader.id)}
            className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group flex flex-col justify-between"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={leader.image}
                alt={leader.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
              <span className="absolute top-3 right-3 bg-chocolate-950/90 text-gold-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase border border-gold-500/30">
                {leader.role.split(' ')[0]}
              </span>
            </div>

            <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-heading font-bold text-lg text-chocolate-900 dark:text-gold-300 group-hover:text-caramel-600 transition-colors">
                  {leader.name}
                </h3>
                <p className="text-xs text-caramel-600 dark:text-caramel-400 font-medium">
                  {leader.role}
                </p>
                <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70 line-clamp-2 mt-2">
                  {leader.bio}
                </p>
              </div>

              <div className="pt-3 border-t border-soft-beige dark:border-chocolate-800 flex items-center justify-between text-xs text-caramel-600 font-semibold">
                <span>View Detailed Profile</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderPrograms = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
          CBC Learning Levels
        </span>
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-chocolate-900 dark:text-gold-300">
          Nurturing Minds from PP1 to Grade 9
        </h2>
        <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80">
          Structured educational pathways tailored to every development stage of your child.
        </p>
      </div>

      <div className="flex justify-center">
        <div className="bg-soft-beige dark:bg-chocolate-900 p-1.5 rounded-2xl border border-chocolate-800/20 inline-flex space-x-2 text-xs sm:text-sm font-semibold">
          {(['Early Years', 'Primary School', 'Junior School'] as const).map((level) => (
            <button
              key={level}
              onClick={() => setActiveGradeLevel(level)}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activeGradeLevel === level
                  ? 'bg-chocolate-800 text-gold-300 shadow-md border border-gold-500/30 font-bold'
                  : 'text-chocolate-900 dark:text-warm-bg/70 hover:bg-white/50'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ACADEMIC_GRADES.filter(g => g.level === activeGradeLevel).map((item, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 sm:p-8 shadow-md space-y-4"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-caramel-600 dark:text-gold-400">
                  {item.level}
                </span>
                <h3 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300">
                  {item.grade}
                </h3>
              </div>
              <span className="px-3 py-1 bg-soft-beige dark:bg-chocolate-950 text-chocolate-900 dark:text-warm-bg font-mono text-xs rounded-full border border-gold-500/20 font-bold">
                Age: {item.ageRange}
              </span>
            </div>

            <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
              {item.description}
            </p>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-chocolate-900 dark:text-gold-300 uppercase">
                Key Learning Subjects:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.keyLearningAreas.map((subj, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 bg-soft-beige dark:bg-chocolate-950 text-chocolate-900 dark:text-warm-bg text-xs rounded-lg border border-chocolate-900/5 font-medium"
                  >
                    {subj}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3 bg-soft-beige/60 dark:bg-chocolate-950/80 rounded-xl text-xs text-chocolate-800 dark:text-gold-200 border-l-2 border-caramel-500">
              <strong>CBC Core Outcome:</strong> {item.cbcfocus}
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderLife = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest block mb-1">
            Extracurricular & Enrichment
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-chocolate-900 dark:text-gold-300">
            Life & Culture at Elite Academy
          </h2>
        </div>

        <button
          onClick={() => {
            setActivePage('student-life');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center space-x-2 text-sm font-semibold text-caramel-600 dark:text-gold-400 hover:underline cursor-pointer"
        >
          <span>Explore All Student Activities</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: "ICT, Robotics & Digital Coding",
            image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
            desc: "Hands-on computer training, e-learning software, and robotics clubs preparing learners for modern tech careers."
          },
          {
            title: "Sports, Games & Physical Health",
            image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
            desc: "Soccer, athletics, volleyball, and physical fitness tournaments cultivating team spirit and resilience."
          },
          {
            title: "Creative Arts, Drama & Quran",
            image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
            desc: "National music competitions, public debate, art exhibitions, and Quranic recitation festivals."
          }
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl overflow-hidden shadow-md group"
          >
            <div className="h-52 overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 space-y-2">
              <h3 className="font-heading font-bold text-xl text-chocolate-900 dark:text-gold-300">
                {item.title}
              </h3>
              <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderGallery = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
          Visual Experience
        </span>
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-chocolate-900 dark:text-gold-300">
          Our Campus & Facilities
        </h2>
        <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80">
          Take a look inside our modern classrooms, laboratories, play areas, and academic events.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold">
        {['All', 'ICT Lab', 'Classrooms', 'Sports', 'Library', 'Graduation'].map((cat) => (
          <button
            key={cat}
            onClick={() => setGalleryCategory(cat)}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              galleryCategory === cat
                ? 'bg-chocolate-800 text-gold-300 font-bold shadow-md'
                : 'bg-soft-beige dark:bg-chocolate-900 text-chocolate-900 dark:text-warm-bg hover:bg-caramel-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGallery.map((item) => (
          <div
            key={item.id}
            onClick={() => onOpenLightbox(item)}
            className="group relative bg-chocolate-900 rounded-3xl overflow-hidden shadow-md cursor-pointer border border-gold-500/20 aspect-[4/3]"
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950 via-chocolate-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-6 space-y-1 text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-chocolate-900/90 px-2.5 py-1 rounded-md border border-gold-500/30">
                {item.category}
              </span>
              <h3 className="font-heading font-bold text-lg text-warm-bg pt-1">
                {item.title}
              </h3>
              <p className="text-xs text-warm-bg/80 line-clamp-1">
                {item.description}
              </p>
            </div>

            <div className="absolute top-4 right-4 p-2 bg-chocolate-950/80 text-gold-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <Eye className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-4">
        <button
          onClick={() => {
            setActivePage('gallery');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-6 py-3 bg-chocolate-800 hover:bg-chocolate-900 text-gold-300 text-sm font-semibold rounded-2xl shadow-md cursor-pointer inline-flex items-center space-x-2"
        >
          <span>View Complete Campus Gallery</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );

  const renderTestimonials = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
          Parent & Alumni Voice
        </span>
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-chocolate-900 dark:text-gold-300">
          What Our School Community Says
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.id}
            className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 sm:p-8 shadow-md relative space-y-4"
          >
            <Quote className="w-10 h-10 text-caramel-500/20 absolute top-6 right-6" />
            
            <div className="flex items-center space-x-1 text-gold-500">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>

            <p className="text-sm text-chocolate-800/90 dark:text-warm-bg/90 italic leading-relaxed relative z-10">
              "{t.comment}"
            </p>

            <div className="pt-4 border-t border-soft-beige dark:border-chocolate-800 flex items-center space-x-3">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-caramel-500" />
              <div>
                <div className="font-heading font-bold text-chocolate-900 dark:text-gold-300 text-sm">
                  {t.name}
                </div>
                <div className="text-xs text-caramel-600 dark:text-caramel-400">
                  {t.role} • {t.relationship}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderNews = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest block">
                Latest Announcements
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-chocolate-900 dark:text-gold-300">
                School News
              </h2>
            </div>
            <button
              onClick={() => {
                setActivePage('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-semibold text-caramel-600 dark:text-gold-400 hover:underline cursor-pointer"
            >
              View All News
            </button>
          </div>

          <div className="space-y-4">
            {NEWS_ITEMS.slice(0, 2).map((news) => (
              <div
                key={news.id}
                onClick={() => {
                  setActivePage('news');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-5 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col sm:flex-row gap-5 items-center"
              >
                <img
                  src={news.imageUrl}
                  alt={news.title}
                  className="w-full sm:w-36 h-32 rounded-2xl object-cover shrink-0"
                />
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-[11px] text-caramel-600 dark:text-gold-400 font-medium">
                    <span>{news.category}</span>
                    <span>•</span>
                    <span>{news.date}</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 leading-snug">
                    {news.title}
                  </h3>
                  <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/75 line-clamp-2">
                    {news.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest block">
                Calendar Highlights
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-chocolate-900 dark:text-gold-300">
                Upcoming Events
              </h2>
            </div>
          </div>

          <div className="space-y-3">
            {UPCOMING_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-2xl p-4 shadow-sm flex items-start space-x-4"
              >
                <div className="p-3 bg-chocolate-800 text-gold-300 rounded-xl text-center shrink-0 border border-gold-500/20">
                  <Calendar className="w-5 h-5 mx-auto mb-1 text-gold-400" />
                  <span className="text-[10px] uppercase font-bold block">{ev.date.split(',')[0]}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-caramel-600 uppercase tracking-wider">
                    {ev.category} • {ev.time}
                  </span>
                  <h4 className="font-heading font-bold text-sm text-chocolate-900 dark:text-gold-300">
                    {ev.title}
                  </h4>
                  <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70 line-clamp-2 mt-1">
                    {ev.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const renderCta = () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 border-2 border-gold-500/40 rounded-3xl p-8 sm:p-12 text-center text-warm-bg shadow-2xl relative overflow-hidden space-y-6">
        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <span className="px-3.5 py-1 bg-gold-500 text-chocolate-950 text-xs font-extrabold uppercase rounded-full inline-block">
            Term III Admissions Open
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg leading-tight">
            Ready to Join Elite Integrated Academy?
          </h2>
          <p className="text-sm sm:text-base text-warm-bg/85 leading-relaxed">
            Give your child the gift of academic excellence, digital literacy, and strong moral character in Wajir, Kenya.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={onOpenEnrollment}
              className="px-8 py-4 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-heading font-bold text-base rounded-2xl shadow-xl border border-gold-400/30 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <UserPlus className="w-5 h-5 text-gold-200" />
              <span>Apply for Admission Online</span>
            </button>
            <a
              href={`tel:${SCHOOL_INFO.phonePrimary}`}
              className="px-8 py-4 bg-chocolate-900 hover:bg-chocolate-800 text-gold-300 font-heading font-semibold text-base rounded-2xl border border-gold-500/30 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <PhoneCall className="w-5 h-5 text-gold-400" />
              <span>Call Admissions: {SCHOOL_INFO.phonePrimary}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="space-y-12 md:space-y-18 lg:space-y-24 pb-24">
      {activeSectionKeys.map((key) => {
        switch (key) {
          case 'hero': return <React.Fragment key={key}>{renderHero()}</React.Fragment>;
          case 'stats': return <React.Fragment key={key}>{renderStats()}</React.Fragment>;
          case 'advantages': return <React.Fragment key={key}>{renderAdvantages()}</React.Fragment>;
          case 'principal': return <React.Fragment key={key}>{renderPrincipal()}</React.Fragment>;
          case 'leadership': return <React.Fragment key={key}>{renderLeadership()}</React.Fragment>;
          case 'programs': return <React.Fragment key={key}>{renderPrograms()}</React.Fragment>;
          case 'life': return <React.Fragment key={key}>{renderLife()}</React.Fragment>;
          case 'gallery': return <React.Fragment key={key}>{renderGallery()}</React.Fragment>;
          case 'testimonials': return <React.Fragment key={key}>{renderTestimonials()}</React.Fragment>;
          case 'news': return <React.Fragment key={key}>{renderNews()}</React.Fragment>;
          case 'cta': return <React.Fragment key={key}>{renderCta()}</React.Fragment>;
          default: return null;
        }
      })}
    </div>
  );
};

