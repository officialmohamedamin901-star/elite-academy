import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SCHOOL_INFO } from '../data/schoolData';
import { PageId } from '../types';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  Bus,
  Navigation,
  ExternalLink,
  Compass
} from 'lucide-react';

interface ContactViewProps {
  setActivePage: (page: PageId) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ setActivePage }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Admissions Office! I would like to inquire about student enrollment at Elite Integrated Academy in Wajir.`
  );

  return (
    <div className="space-y-16 pb-16">
      <Breadcrumbs currentPage="contact" pageTitle="Contact & Campus Location" setActivePage={setActivePage} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 rounded-3xl p-8 sm:p-14 text-warm-bg shadow-xl border border-gold-500/30 text-center space-y-4">
          <span className="px-4 py-1.5 bg-chocolate-800 text-gold-300 text-xs font-extrabold uppercase rounded-full border border-gold-500/30 inline-block">
            We Are Here To Assist
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg tracking-tight">
            Contact Elite Integrated Academy
          </h1>
          <p className="text-sm sm:text-base text-warm-bg/85 max-w-2xl mx-auto leading-relaxed">
            Have questions regarding CBC admissions, bus transport routes, or school fees? Get in touch with our administrative office in Wajir Town.
          </p>
        </div>
      </section>

      {/* Main Grid: Contact Info & Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Contact Details Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
              <h3 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300">
                School Office & Registry
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-chocolate-800/90 dark:text-warm-bg/85">
                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-soft-beige dark:bg-chocolate-800 text-caramel-600 dark:text-gold-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-chocolate-900 dark:text-gold-300">Campus Location</div>
                    <div>{SCHOOL_INFO.location}</div>
                    <div className="text-xs text-chocolate-600 dark:text-warm-bg/60">{SCHOOL_INFO.poBox}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-soft-beige dark:bg-chocolate-800 text-caramel-600 dark:text-gold-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-chocolate-900 dark:text-gold-300">Phone Contacts</div>
                    <div>Main Office: {SCHOOL_INFO.phonePrimary}</div>
                    <div>Admissions Desk: {SCHOOL_INFO.phoneSecondary}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-soft-beige dark:bg-chocolate-800 text-caramel-600 dark:text-gold-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-chocolate-900 dark:text-gold-300">Email Enquiries</div>
                    <div>{SCHOOL_INFO.emailInfo}</div>
                    <div>{SCHOOL_INFO.emailAdmissions}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-soft-beige dark:bg-chocolate-800 text-caramel-600 dark:text-gold-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-chocolate-900 dark:text-gold-300">Office Working Hours</div>
                    <div>Monday - Friday: 7:30 AM - 4:30 PM</div>
                    <div>Saturday: 8:30 AM - 12:30 PM</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-soft-beige dark:border-chocolate-800">
                <a
                  href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl flex items-center justify-center space-x-2 text-xs shadow-md transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 sm:p-8 shadow-md">
              <h3 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300 mb-2">
                Send Us a Direct Message
              </h3>
              <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70 mb-6">
                Fill out the inquiry form below and our administrative registrar will get back to you within 24 hours.
              </p>

              {submitted ? (
                <div className="p-8 text-center space-y-4 bg-soft-beige dark:bg-chocolate-950 rounded-2xl border border-emerald-500/30">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h4 className="font-heading font-bold text-xl text-chocolate-900 dark:text-gold-300">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-chocolate-800/80 dark:text-warm-bg/80">
                    Thank you, <span className="font-semibold">{formState.name}</span>. We have received your inquiry and will contact you via email or phone.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2 bg-chocolate-800 text-gold-300 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Abdi Hassan"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 text-xs text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="07XX XXX XXX"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 text-xs text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">Email Address</label>
                      <input
                        type="email"
                        placeholder="parent@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 text-xs text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">Inquiry Category</label>
                      <select
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 text-xs text-chocolate-900 dark:text-warm-bg focus:outline-none"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Admission & Placement">Admission & Placement</option>
                        <option value="Fee Structure & Transport">Fee Structure & Transport</option>
                        <option value="Junior Secondary School">Junior Secondary School</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-chocolate-900 dark:text-gold-300">Message *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Write your questions or comments here..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 text-xs text-chocolate-900 dark:text-warm-bg focus:outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-chocolate-800 hover:bg-chocolate-900 text-gold-300 font-semibold text-xs rounded-xl shadow-md cursor-pointer flex items-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Interactive Embedded Google Map Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-caramel-500" />
                <span>Interactive Campus Map</span>
              </span>
              <h3 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300">
                School Location & Navigation Guide
              </h3>
              <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70">
                School Road, Off Wajir-Moyale Highway, Wajir Town, Wajir County, Kenya
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Wajir+Kenya"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-caramel-500 hover:bg-caramel-600 text-white rounded-xl text-xs font-semibold flex items-center space-x-2 shadow-md transition-colors cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Driving Directions</span>
              </a>
              <a
                href="https://maps.google.com/?q=Wajir+Kenya"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 text-chocolate-900 dark:text-warm-bg border border-chocolate-900/10 dark:border-chocolate-800 hover:bg-caramel-50 dark:hover:bg-chocolate-800 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <ExternalLink className="w-4 h-4 text-caramel-500" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map iframe */}
          <div className="relative w-full h-[380px] sm:h-[440px] rounded-2xl overflow-hidden border border-chocolate-900/15 dark:border-gold-500/30 shadow-inner group">
            <iframe
              title="Elite Integrated Academy Wajir Location Map"
              src="https://maps.google.com/maps?q=Wajir,+Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer"
            ></iframe>

            {/* Floating Location Tag Overlay */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-chocolate-950/90 text-warm-bg p-4 rounded-2xl border border-gold-500/30 shadow-lg backdrop-blur-sm space-y-1.5">
              <div className="flex items-center space-x-2 text-gold-300 font-bold text-xs">
                <MapPin className="w-4 h-4 text-caramel-400 shrink-0" />
                <span>Elite Integrated Academy</span>
              </div>
              <p className="text-[11px] text-warm-bg/85 leading-relaxed">
                Central Campus, School Road, Wajir Town. Prospective parents and visitors welcome at the main registry.
              </p>
              <div className="text-[10px] text-gold-400/90 font-mono pt-0.5">
                Coordinates: 1.7471° N, 40.0573° E
              </div>
            </div>
          </div>

          {/* Nearby Transport & Landmark Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 bg-soft-beige dark:bg-chocolate-950 rounded-2xl border border-chocolate-900/5 dark:border-chocolate-800 space-y-1">
              <div className="flex items-center space-x-2 text-xs font-bold text-chocolate-900 dark:text-gold-300">
                <Bus className="w-4 h-4 text-caramel-500" />
                <span>School Bus Pickup Zones</span>
              </div>
              <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70">
                Bus routes cover Central Wajir Town, Bulla Power, Bulla Jamhuria, and Airport Road.
              </p>
            </div>

            <div className="p-4 bg-soft-beige dark:bg-chocolate-950 rounded-2xl border border-chocolate-900/5 dark:border-chocolate-800 space-y-1">
              <div className="flex items-center space-x-2 text-xs font-bold text-chocolate-900 dark:text-gold-300">
                <Clock className="w-4 h-4 text-caramel-500" />
                <span>Visitor & Registry Hours</span>
              </div>
              <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70">
                Administrative office open Mon-Fri: 7:30 AM - 4:30 PM & Sat: 8:30 AM - 12:30 PM.
              </p>
            </div>

            <div className="p-4 bg-soft-beige dark:bg-chocolate-950 rounded-2xl border border-chocolate-900/5 dark:border-chocolate-800 space-y-1">
              <div className="flex items-center space-x-2 text-xs font-bold text-chocolate-900 dark:text-gold-300">
                <Compass className="w-4 h-4 text-caramel-500" />
                <span>Local Landmarks</span>
              </div>
              <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70">
                Located 5 minutes from Wajir County Referral Hospital & 10 minutes from Wajir Airport.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
