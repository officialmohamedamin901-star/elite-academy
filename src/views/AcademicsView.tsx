import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ACADEMIC_GRADES } from '../data/schoolData';
import { PageId } from '../types';
import { BookOpen, GraduationCap, Cpu, Award, CheckCircle2, Calendar, FileText, Compass, Sparkles } from 'lucide-react';

interface AcademicsViewProps {
  setActivePage: (page: PageId) => void;
  onOpenEnrollment: () => void;
}

export const AcademicsView: React.FC<AcademicsViewProps> = ({ setActivePage, onOpenEnrollment }) => {
  const [selectedLevel, setSelectedLevel] = useState<'All' | 'Early Years' | 'Primary School' | 'Junior School'>('All');

  const cbcPillars = [
    { title: "Communication & Collaboration", desc: "Developing articulate speech, active listening, and cooperative teamwork skills." },
    { title: "Critical Thinking & Problem Solving", desc: "Encouraging logical analysis, practical experimentation, and independent reasoning." },
    { title: "Creativity & Imagination", desc: "Nurturing artistic expression, musical performance, and innovative design thinking." },
    { title: "Digital Literacy", desc: "Equipping every learner with computer fundamentals, Scratch coding, and safe internet research skills." },
    { title: "Citizenship & Moral Values", desc: "Instilling deep respect for community, environmental stewardship, and ethical leadership." }
  ];

  const termCalendar = [
    { term: "Term I 2026", dates: "January 06 - April 10, 2026", break: "Mid-Term: Feb 20 - Feb 24", exams: "Formative Rubrics & Term Projects" },
    { term: "Term II 2026", dates: "May 05 - August 07, 2026", break: "Mid-Term: June 19 - June 23", exams: "County Music & Science Fair" },
    { term: "Term III 2026", dates: "August 25 - November 13, 2026", break: "Mid-Term: Oct 02 - Oct 05", exams: "Junior Secondary Summative Assessment" }
  ];

  const filteredGrades = selectedLevel === 'All'
    ? ACADEMIC_GRADES
    : ACADEMIC_GRADES.filter(g => g.level === selectedLevel);

  return (
    <div className="space-y-16 pb-16">
      <Breadcrumbs currentPage="academics" pageTitle="Academics & CBC Curriculum" setActivePage={setActivePage} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 rounded-3xl p-8 sm:p-12 text-warm-bg shadow-xl border border-gold-500/30 text-center space-y-4">
          <span className="px-4 py-1.5 bg-chocolate-800 text-gold-300 text-xs font-extrabold uppercase rounded-full border border-gold-500/30 inline-block">
            Accredited CBC Basic Education
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg tracking-tight">
            Academic Programs & Competency-Based Curriculum
          </h1>
          <p className="text-sm sm:text-base text-warm-bg/85 max-w-3xl mx-auto leading-relaxed">
            At Elite Integrated Academy, we combine the rigorous Kenya National CBC framework with individual learner tracking, practical science labs, digital literacy, and moral character education.
          </p>
        </div>
      </section>

      {/* CBC Core Competencies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
            KICD Framework
          </span>
          <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
            5 Pillars of Our CBC Learning Strategy
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {cbcPillars.map((p, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-2xl p-5 space-y-2 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 rounded-full bg-caramel-500 text-white font-bold text-xs flex items-center justify-center mb-3">
                  {idx + 1}
                </div>
                <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 leading-snug">
                  {p.title}
                </h3>
              </div>
              <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/75 pt-2 border-t border-soft-beige dark:border-chocolate-800">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Grade Level Explorer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest block">
              Curriculum Levels
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-chocolate-900 dark:text-gold-300">
              Grade Breakdown (PP1 to Grade 9)
            </h2>
          </div>

          {/* Filters */}
          <div className="bg-soft-beige dark:bg-chocolate-900 p-1 rounded-xl border border-chocolate-800/20 flex space-x-1 text-xs font-semibold">
            {['All', 'Early Years', 'Primary School', 'Junior School'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl as any)}
                className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-chocolate-800 text-gold-300 font-bold shadow-sm'
                    : 'text-chocolate-900 dark:text-warm-bg hover:bg-white/40'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {filteredGrades.map((grade, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-4 space-y-2">
                <span className="px-3 py-1 bg-soft-beige dark:bg-chocolate-950 text-caramel-600 dark:text-gold-400 text-xs font-bold uppercase rounded-full border border-gold-500/20">
                  {grade.level}
                </span>
                <h3 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300">
                  {grade.grade}
                </h3>
                <div className="text-xs font-medium text-chocolate-700/80 dark:text-warm-bg/70">
                  Target Age: {grade.ageRange}
                </div>
                <p className="text-xs text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed pt-2">
                  {grade.description}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-2">
                <div className="text-xs font-bold text-chocolate-900 dark:text-gold-300 uppercase tracking-wider">
                  Core Subjects & Learning Activity Areas:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {grade.keyLearningAreas.map((subj, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1 bg-soft-beige/80 dark:bg-chocolate-950 text-chocolate-900 dark:text-warm-bg text-xs rounded-xl font-medium border border-chocolate-900/5"
                    >
                      {subj}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3 bg-soft-beige dark:bg-chocolate-950 p-4 rounded-2xl border border-gold-500/20 space-y-2 text-xs">
                <div className="font-bold text-caramel-600 dark:text-gold-400 uppercase">
                  CBC Focus Assessment:
                </div>
                <p className="text-chocolate-800 dark:text-warm-bg/90 italic">
                  "{grade.cbcfocus}"
                </p>
                <button
                  onClick={onOpenEnrollment}
                  className="w-full py-2 bg-chocolate-800 hover:bg-chocolate-900 text-gold-300 text-xs font-semibold rounded-xl mt-2 cursor-pointer"
                >
                  Apply for {grade.grade.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Calendar Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
            Term Dates
          </span>
          <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
            2026 Academic Calendar
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {termCalendar.map((term, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm space-y-3"
            >
              <div className="p-3 bg-chocolate-800 text-gold-300 rounded-2xl flex items-center justify-between font-heading font-bold text-base">
                <span>{term.term}</span>
                <Calendar className="w-5 h-5 text-gold-400" />
              </div>

              <div className="text-xs space-y-2 text-chocolate-800/90 dark:text-warm-bg/90 pt-2">
                <div><strong>Duration:</strong> {term.dates}</div>
                <div><strong>Mid-Term Break:</strong> {term.break}</div>
                <div><strong>Assessments:</strong> {term.exams}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
