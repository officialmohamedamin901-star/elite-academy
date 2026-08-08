import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageId } from '../types';
import { Trophy, Award, Users, Compass, Heart, Sparkles, BookOpen, Cpu, Music } from 'lucide-react';

interface StudentLifeViewProps {
  setActivePage: (page: PageId) => void;
  onOpenEnrollment: () => void;
}

export const StudentLifeView: React.FC<StudentLifeViewProps> = ({ setActivePage, onOpenEnrollment }) => {
  const clubs = [
    { title: "Robotics & Coding Society", icon: Cpu, desc: "Building Scratch programs, basic electronics, line-following robots, and 3D printing design." },
    { title: "Quran & Moral Leadership Club", icon: Sparkles, desc: "Fostering Tajweed recitation, Arabic calligraphy, public preaching, and ethical civic values." },
    { title: "Journalism & Public Debate", icon: BookOpen, desc: "Publishing the termly school newsletter, organizing inter-class debates, and public speaking." },
    { title: "Environmental & Young Farmers", icon: Compass, desc: "Drip irrigation projects, tree planting across Wajir County, and kitchen gardening." },
    { title: "Music, Drama & Cultural Troupe", icon: Music, desc: "Traditional verse, choral music, folk dances, and national festival performances." },
    { title: "Scouts & First Aid Cadet", icon: Award, desc: "Outdoor camping skills, parade drills, emergency first aid training, and community service." }
  ];

  const sports = [
    { title: "Soccer & Football Academy", desc: "Coached teams competing in county school leagues with dedicated training pitches." },
    { title: "Athletics & Track Running", desc: "Sprint, relay, and long-distance training cultivating agility and endurance." },
    { title: "Volleyball & Netball", desc: "Building hand-eye coordination, team strategies, and athletic discipline." }
  ];

  return (
    <div className="space-y-16 pb-16">
      <Breadcrumbs currentPage="student-life" pageTitle="Student Life & Co-Curricular" setActivePage={setActivePage} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 rounded-3xl p-8 sm:p-14 text-warm-bg shadow-xl border border-gold-500/30 text-center space-y-4">
          <span className="px-4 py-1.5 bg-chocolate-800 text-gold-300 text-xs font-extrabold uppercase rounded-full border border-gold-500/30 inline-block">
            Holistic Child Development
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg tracking-tight">
            Vibrant Student Life at Elite Academy
          </h1>
          <p className="text-sm sm:text-base text-warm-bg/85 max-w-2xl mx-auto leading-relaxed">
            Education extends far beyond classroom desks. We nurture talents through active sports, STEM robotics, public debate, creative arts, and community service.
          </p>
        </div>
      </section>

      {/* Clubs & Societies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
            Enrichment Activities
          </span>
          <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
            Clubs & Societies
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((club, idx) => {
            const IconComp = club.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-soft-beige dark:bg-chocolate-800 text-caramel-600 dark:text-gold-400 flex items-center justify-center border border-gold-500/20">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-chocolate-900 dark:text-gold-300">
                  {club.title}
                </h3>
                <p className="text-xs sm:text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
                  {club.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sports & Athletics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-soft-beige dark:bg-chocolate-900 rounded-3xl p-8 lg:p-12 border border-chocolate-800/10 dark:border-gold-500/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
              Physical Health & Fitness
            </span>
            <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
              Sports & Athletics Program
            </h2>
            <p className="text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
              Our sports curriculum emphasizes physical health, tactical teamwork, endurance, and sportsmanship. Every learner participates in weekly guided physical education and inter-house tournaments.
            </p>

            <div className="space-y-3 pt-2">
              {sports.map((s, idx) => (
                <div key={idx} className="p-4 bg-white dark:bg-chocolate-950 rounded-2xl border border-chocolate-900/5 space-y-1">
                  <h4 className="font-heading font-bold text-sm text-chocolate-900 dark:text-gold-300 flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-caramel-500" />
                    <span>{s.title}</span>
                  </h4>
                  <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/75">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80"
              alt="School Athletics & Sports"
              className="w-full h-96 object-cover rounded-3xl shadow-xl border-4 border-chocolate-800"
            />
          </div>

        </div>
      </section>

    </div>
  );
};
