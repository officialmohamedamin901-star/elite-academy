import React, { useState } from 'react';
import { PageId } from '../types';
import { SCHOOL_INFO } from '../data/schoolData';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Send,
  CheckCircle2,
  ShieldCheck,
  Download,
  Calendar
} from 'lucide-react';

interface FooterProps {
  setActivePage: (page: PageId) => void;
  onOpenEnrollment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, onOpenEnrollment }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handlePageLink = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-chocolate-950 text-warm-bg/90 pt-16 pb-12 border-t-4 border-gold-500 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#E6A817_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-chocolate-800/80">
          
          {/* Col 1: About & Motto */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-chocolate-800 text-gold-400 flex items-center justify-center border border-gold-500/30 shadow-md">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <span className="font-heading font-bold text-2xl text-warm-bg block leading-tight">
                  Elite Integrated Academy
                </span>
                <span className="text-xs font-semibold text-gold-400 tracking-wider uppercase">
                  Wajir County • Kenya
                </span>
              </div>
            </div>

            <p className="text-sm text-warm-bg/75 leading-relaxed max-w-md">
              A premier private Primary and Junior Secondary School in Wajir, Kenya. Committed to delivering holistic Competency-Based Curriculum (CBC) basic education, academic rigour, and strong character foundation.
            </p>

            <div className="p-4 rounded-xl bg-chocolate-900/90 border border-gold-500/20 text-xs space-y-1">
              <div className="text-gold-400 font-semibold tracking-wide uppercase">School Motto</div>
              <div className="text-warm-bg font-heading text-sm italic">"{SCHOOL_INFO.motto}"</div>
            </div>

            <div className="pt-2 flex items-center space-x-3 text-xs text-warm-bg/60">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Ministry of Education Registered & Accredited</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-gold-400 text-base uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'About Our School' },
                { id: 'academics', label: 'CBC Curriculum' },
                { id: 'admissions', label: 'Admissions & Fees' },
                { id: 'leadership', label: 'Leadership & Staff' },
                { id: 'gallery', label: 'Campus Gallery' },
                { id: 'student-life', label: 'Student Life & Clubs' },
                { id: 'news', label: 'News & Events' }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handlePageLink(item.id as PageId)}
                    className="text-warm-bg/80 hover:text-gold-300 transition-colors inline-flex items-center space-x-1.5 cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-caramel-400" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Academic Levels & Resources */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-gold-400 text-base uppercase tracking-wider">
              Academic Levels
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => handlePageLink('academics')} className="text-warm-bg/80 hover:text-gold-300 transition-colors inline-flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3.5 h-3.5 text-caramel-400" />
                  <span>Early Years (PP1 & PP2)</span>
                </button>
              </li>
              <li>
                <button onClick={() => handlePageLink('academics')} className="text-warm-bg/80 hover:text-gold-300 transition-colors inline-flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3.5 h-3.5 text-caramel-400" />
                  <span>Lower Primary (Grade 1-3)</span>
                </button>
              </li>
              <li>
                <button onClick={() => handlePageLink('academics')} className="text-warm-bg/80 hover:text-gold-300 transition-colors inline-flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3.5 h-3.5 text-caramel-400" />
                  <span>Upper Primary (Grade 4-6)</span>
                </button>
              </li>
              <li>
                <button onClick={() => handlePageLink('academics')} className="text-warm-bg/80 hover:text-gold-300 transition-colors inline-flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3.5 h-3.5 text-caramel-400" />
                  <span>Junior Secondary (Grade 7-9)</span>
                </button>
              </li>
              <li className="pt-2">
                <button onClick={() => handlePageLink('downloads')} className="text-warm-bg/80 hover:text-gold-300 transition-colors inline-flex items-center space-x-1.5 cursor-pointer font-medium text-gold-300">
                  <Download className="w-3.5 h-3.5 text-gold-400" />
                  <span>Download Prospectus</span>
                </button>
              </li>
              <li>
                <button onClick={() => handlePageLink('downloads')} className="text-warm-bg/80 hover:text-gold-300 transition-colors inline-flex items-center space-x-1.5 cursor-pointer text-gold-300">
                  <Calendar className="w-3.5 h-3.5 text-gold-400" />
                  <span>Academic Calendar</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-gold-400 text-base uppercase tracking-wider">
              Contact & Location
            </h3>
            <ul className="space-y-3 text-xs text-warm-bg/80">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-caramel-400 shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.location}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-caramel-400 shrink-0" />
                <a href={`tel:${SCHOOL_INFO.phonePrimary}`} className="hover:text-gold-300">
                  {SCHOOL_INFO.phonePrimary}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-caramel-400 shrink-0" />
                <a href={`mailto:${SCHOOL_INFO.emailInfo}`} className="hover:text-gold-300">
                  {SCHOOL_INFO.emailInfo}
                </a>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-caramel-400 shrink-0 mt-0.5" />
                <span>Mon - Fri: 7:30 AM - 4:30 PM<br />Sat: 8:30 AM - 12:30 PM</span>
              </li>
            </ul>

            <div className="pt-2">
              <div className="text-xs font-semibold text-gold-300 mb-2">School Newsletter</div>
              {subscribed ? (
                <div className="p-2.5 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>Subscribed successfully!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center space-x-1.5">
                  <input
                    type="email"
                    required
                    placeholder="Parent email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-chocolate-900 border border-chocolate-700 focus:border-gold-400 rounded-lg px-3 py-2 text-xs text-white placeholder-warm-bg/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-caramel-500 hover:bg-caramel-600 text-white rounded-lg transition-colors cursor-pointer shrink-0"
                    title="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-warm-bg/60 space-y-4 md:space-y-0">
          <div>
            © {new Date().getFullYear()} Elite Integrated Academy • Wajir, Kenya. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-6">
            <button onClick={() => handlePageLink('downloads')} className="hover:text-gold-300 transition-colors">
              School Policies
            </button>
            <span>•</span>
            <button onClick={() => handlePageLink('contact')} className="hover:text-gold-300 transition-colors">
              Parent Portal Help
            </button>
            <span>•</span>
            <button onClick={() => handlePageLink('admissions')} className="hover:text-gold-300 transition-colors">
              Fee Schedule
            </button>
            <span>•</span>
            <button onClick={() => handlePageLink('cms')} className="font-bold text-gold-400 hover:text-white transition-colors">
              CMS Admin Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
