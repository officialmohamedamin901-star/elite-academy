import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FeeCalculator } from '../components/FeeCalculator';
import { FAQS, SCHOOL_INFO } from '../data/schoolData';
import { PageId } from '../types';
import { UserPlus, FileCheck, CheckCircle2, HelpCircle, ChevronDown, ChevronUp, Download, Phone } from 'lucide-react';

interface AdmissionsViewProps {
  setActivePage: (page: PageId) => void;
  onOpenEnrollment: () => void;
}

export const AdmissionsView: React.FC<AdmissionsViewProps> = ({ setActivePage, onOpenEnrollment }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [faqFilter, setFaqFilter] = useState<string>('All');

  const processSteps = [
    {
      step: "01",
      title: "Online Application / Inquiry",
      desc: "Submit your student details through our online admission wizard or visit our Wajir campus admissions office."
    },
    {
      step: "02",
      title: "Document Verification",
      desc: "Provide the student's Birth Certificate, 2 passport photos, and previous school academic progress report."
    },
    {
      step: "03",
      title: "Learner CBC Placement Assessment",
      desc: "A friendly, age-appropriate assessment to determine appropriate learning level and literacy benchmark."
    },
    {
      step: "04",
      title: "Fee Payment & Welcome Package",
      desc: "Receive official admission letter, fee structure invoice, uniform code, and school bus pickup route schedule."
    }
  ];

  const requiredDocuments = [
    "Copy of Child's Official Birth Certificate (Mandatory)",
    "2 Recent Passport-Sized Photographs of the Learner",
    "Copy of Parent/Guardian National ID Card or Passport",
    "Learner's Report Form / Transfer Letter from previous school",
    "Duly Completed Medical Assessment & Emergency Contact Form",
    "NEMIS Number (for Grade 1 - Grade 9 learners)"
  ];

  const filteredFaqs = faqFilter === 'All'
    ? FAQS
    : FAQS.filter(f => f.category === faqFilter);

  return (
    <div className="space-y-16 pb-16">
      <Breadcrumbs currentPage="admissions" pageTitle="Admissions & Fee Estimator" setActivePage={setActivePage} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 rounded-3xl p-8 sm:p-14 text-warm-bg shadow-xl border border-gold-500/30 text-center space-y-4">
          <span className="px-4 py-1.5 bg-chocolate-800 text-gold-300 text-xs font-extrabold uppercase rounded-full border border-gold-500/30 inline-block">
            Term III 2026 Admissions Open
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg tracking-tight">
            Joining the Elite Academy Family
          </h1>
          <p className="text-sm sm:text-base text-warm-bg/85 max-w-2xl mx-auto leading-relaxed">
            We welcome learners from PP1 through Grade 8 into our inclusive, structured, and modern learning environment in Wajir Town.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenEnrollment}
              className="px-8 py-3.5 bg-caramel-500 hover:bg-caramel-600 text-white font-heading font-bold text-sm rounded-xl shadow-lg border border-gold-400/30 cursor-pointer inline-flex items-center space-x-2"
            >
              <UserPlus className="w-5 h-5 text-gold-200" />
              <span>Fill Online Admission Form</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-Step Admission Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
            Step-by-Step
          </span>
          <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
            Simple 4-Step Admission Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm space-y-3 relative group"
            >
              <div className="text-3xl font-heading font-extrabold text-gold-500/30 dark:text-gold-400/20 absolute top-4 right-6">
                {step.step}
              </div>
              <div className="w-10 h-10 rounded-xl bg-chocolate-800 text-gold-400 flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </div>
              <h3 className="font-heading font-bold text-lg text-chocolate-900 dark:text-gold-300">
                {step.title}
              </h3>
              <p className="text-xs text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Fee Calculator Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
            Transparent Pricing
          </span>
          <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
            Fee Estimator & Calculator
          </h2>
          <p className="text-xs sm:text-sm text-chocolate-800/80 dark:text-warm-bg/80">
            Select your child's grade level and optional services to calculate precise termly costs.
          </p>
        </div>

        <FeeCalculator onOpenEnrollment={onOpenEnrollment} />
      </section>

      {/* Required Documents Checklist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-soft-beige dark:bg-chocolate-900 rounded-3xl p-8 border border-chocolate-800/10 dark:border-gold-500/20 space-y-6">
          <div className="flex items-center space-x-3">
            <FileCheck className="w-8 h-8 text-caramel-600 dark:text-gold-400" />
            <div>
              <h3 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300">
                Required Enrollment Checklist
              </h3>
              <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70">
                Please bring original and copies of these documents during physical registration.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {requiredDocuments.map((doc, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-chocolate-950 p-4 rounded-2xl border border-chocolate-900/5 flex items-center space-x-3 text-xs sm:text-sm text-chocolate-900 dark:text-warm-bg font-medium"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest block">
              Parent Guide
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-chocolate-900 dark:text-gold-300">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="bg-soft-beige dark:bg-chocolate-900 p-1 rounded-xl border border-chocolate-800/20 flex space-x-1 text-xs font-semibold">
            {['All', 'General', 'Admissions', 'Curriculum', 'Transport & Meals'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFaqFilter(cat)}
                className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                  faqFilter === cat
                    ? 'bg-chocolate-800 text-gold-300 font-bold shadow-sm'
                    : 'text-chocolate-900 dark:text-warm-bg hover:bg-white/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-2xl overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 flex justify-between items-center cursor-pointer"
                >
                  <span className="flex items-center space-x-3">
                    <HelpCircle className="w-5 h-5 text-caramel-500 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-caramel-500" /> : <ChevronDown className="w-5 h-5 text-chocolate-400" />}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed border-t border-soft-beige dark:border-chocolate-800">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
