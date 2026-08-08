import React from 'react';
import { SCHOOL_INFO, LEADERSHIP_PROFILES } from '../data/schoolData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageId } from '../types';
import { GraduationCap, Award, ShieldCheck, Heart, Sparkles, CheckCircle2, History, Target, Eye, BookOpen, Quote } from 'lucide-react';

interface AboutViewProps {
  setActivePage: (page: PageId) => void;
  onOpenEnrollment: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ setActivePage, onOpenEnrollment }) => {
  const milestones = [
    { year: "2012", title: "Foundation of Elite Academy", desc: "Established with 45 Early Years pupils and 3 classrooms in Wajir Town." },
    { year: "2016", title: "Expansion to Upper Primary", desc: "Built modern science demonstration labs and introduced school bus transport routes." },
    { year: "2020", title: "Solar ICT Center Commissioned", desc: "Pioneered digital literacy and computer coding for lower primary pupils in Wajir County." },
    { year: "2023", title: "Junior Secondary School (JSS) Accreditation", desc: "Received official Ministry of Education registration for Grade 7 - Grade 9 CBC pathways." },
    { year: "2026", title: "Top Academic School in District", desc: "Achieved 98.4% national assessment pass rate and county robotics championship." }
  ];

  return (
    <div className="space-y-16 pb-16">
      <Breadcrumbs currentPage="about" pageTitle="About Us" setActivePage={setActivePage} />

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 rounded-3xl p-8 sm:p-14 text-warm-bg shadow-xl border border-gold-500/30 text-center space-y-4">
          <span className="px-4 py-1.5 bg-chocolate-800 text-gold-300 text-xs font-extrabold uppercase rounded-full border border-gold-500/30 inline-block">
            Our Legacy in Wajir
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg tracking-tight">
            Nurturing Kenya's Next Generation of Virtuous Leaders
          </h1>
          <p className="text-sm sm:text-base text-warm-bg/85 max-w-3xl mx-auto leading-relaxed">
            Elite Integrated Academy was founded to bridge educational inequality in Northern Kenya by delivering world-class basic education, state-of-the-art ICT literacy, and deep moral values.
          </p>
        </div>
      </section>

      {/* Mission, Vision & Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-8 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-caramel-500 text-white flex items-center justify-center shadow-md">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300">
              Our Mission
            </h3>
            <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
              {SCHOOL_INFO.mission}
            </p>
          </div>

          <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-8 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-chocolate-800 text-gold-400 flex items-center justify-center shadow-md border border-gold-500/30">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300">
              Our Vision
            </h3>
            <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
              {SCHOOL_INFO.vision}
            </p>
          </div>

          <div className="bg-chocolate-900 text-gold-300 rounded-3xl p-8 shadow-md border border-gold-500/30 space-y-4 md:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 rounded-2xl bg-gold-500 text-chocolate-950 flex items-center justify-center shadow-md font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-2xl text-warm-bg">
              School Motto
            </h3>
            <p className="text-lg font-heading italic text-gold-300">
              "{SCHOOL_INFO.motto}"
            </p>
            <p className="text-xs text-warm-bg/75 leading-relaxed">
              Guiding every lesson, athletic contest, and community project at Elite Integrated Academy.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values Detail Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
            Ethical Pillars
          </span>
          <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
            Our Core Values
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SCHOOL_INFO.coreValues.map((val, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-2xl p-5 text-center space-y-2 shadow-sm"
            >
              <div className="w-8 h-8 rounded-full bg-caramel-100 dark:bg-chocolate-800 text-caramel-600 dark:text-gold-400 flex items-center justify-center mx-auto font-bold text-sm">
                {idx + 1}
              </div>
              <h4 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                {val.title}
              </h4>
              <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/75">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Founder's Story & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-soft-beige dark:bg-chocolate-900 rounded-3xl p-8 lg:p-12 border border-chocolate-800/10 dark:border-gold-500/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <img
              src={LEADERSHIP_PROFILES[0].image}
              alt="Founder Dr. Abdiwahab Mohamed"
              className="w-full h-80 object-cover rounded-3xl shadow-xl border-4 border-chocolate-800"
            />
            <div className="p-4 bg-white dark:bg-chocolate-950 rounded-2xl border border-gold-500/20 text-center">
              <div className="font-heading font-bold text-chocolate-900 dark:text-gold-300">
                {LEADERSHIP_PROFILES[0].name}
              </div>
              <div className="text-xs text-caramel-600 dark:text-caramel-400">
                {LEADERSHIP_PROFILES[0].role}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
              Founding Story
            </span>
            <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
              Building a Beacon of Hope in Wajir County
            </h2>

            <div className="space-y-3 text-sm text-chocolate-800/90 dark:text-warm-bg/80 leading-relaxed font-body">
              <p>
                In 2012, Dr. Abdiwahab Mohamed recognized a critical gap in Northern Kenya: bright young minds often lacked access to modernized, digitally connected, and morally grounded primary schooling. Driven by a passion for educational equity, he founded Elite Integrated Academy.
              </p>
              <p>
                Starting with just three classrooms, the academy has expanded into a comprehensive institution featuring a solar-powered computer lab, specialized science workstations, comfortable bus transport, and an enviable national examination record.
              </p>
            </div>

            <div className="p-4 bg-white dark:bg-chocolate-950 rounded-2xl border-l-4 border-caramel-500 text-xs italic text-chocolate-900 dark:text-gold-200">
              "{LEADERSHIP_PROFILES[0].quote}"
            </div>
          </div>

        </div>
      </section>

      {/* Historical Milestones Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
            Our Journey
          </span>
          <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
            Historical Milestones
          </h2>
        </div>

        <div className="relative border-l-2 border-caramel-500/30 pl-6 sm:pl-8 ml-4 sm:ml-12 space-y-8">
          {milestones.map((m, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-caramel-500 border-4 border-white dark:border-chocolate-950 group-hover:scale-125 transition-transform"></div>
              <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-2xl p-6 shadow-sm space-y-1">
                <span className="font-mono font-bold text-xs text-caramel-600 dark:text-gold-400 px-2.5 py-1 bg-soft-beige dark:bg-chocolate-950 rounded-lg">
                  {m.year}
                </span>
                <h3 className="font-heading font-bold text-lg text-chocolate-900 dark:text-gold-300 pt-1">
                  {m.title}
                </h3>
                <p className="text-xs sm:text-sm text-chocolate-800/80 dark:text-warm-bg/80">
                  {m.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-chocolate-900 text-gold-300 rounded-3xl p-8 sm:p-10 text-center space-y-4 border border-gold-500/30">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-warm-bg">
            Experience the Elite Integrated Academy Difference
          </h2>
          <p className="text-xs sm:text-sm text-warm-bg/80 max-w-xl mx-auto">
            Schedule a personal campus tour or speak with our Headteacher regarding admission requirements.
          </p>
          <button
            onClick={onOpenEnrollment}
            className="px-6 py-3 bg-caramel-500 hover:bg-caramel-600 text-white font-heading font-semibold text-sm rounded-xl shadow-md cursor-pointer inline-block"
          >
            Start Online Admission
          </button>
        </div>
      </section>

    </div>
  );
};
