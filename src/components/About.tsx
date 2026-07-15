import React from "react";
import { Compass, Eye, HeartHandshake, BookOpen, GraduationCap, Award, Lightbulb, Linkedin, Mail } from "lucide-react";
import { TeamMember, ValueItem } from "../types";

export default function About() {
  const values: ValueItem[] = [
    {
      title: "Quality Education",
      description: "We deliver industry-vetted curricula, structured notes, and up-to-date question banks to ensure absolute learning precision."
    },
    {
      title: "Practical Learning",
      description: "We focus on hands-on application—writing actual code, debugging scripts, and solving active numerical worksheets."
    },
    {
      title: "Student Success",
      description: "Our primary metric of success is the successful placement and growth of our graduating students in stable careers."
    },
    {
      title: "Innovation",
      description: "We constantly evolve our syllabus to align with modern corporate demands, emerging technologies, and recruiter expectations."
    }
  ];

  const team: TeamMember[] = [
    {
      name: "Vikram Sharma",
      role: "Founder & Director",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200",
      bio: "Former Principal Engineer at Oracle & Microsoft. Passionate about reforming professional training setups for Indian tech graduates.",
      linkedin: "#linkedin-vikram"
    },
    {
      name: "Sneha Patil",
      role: "Lead Java & DSA Trainer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
      bio: "8+ years of Java instruction experience. Expert in Object-Oriented Principles, Collections API, and algorithmic problem-solving structures.",
      linkedin: "#linkedin-sneha"
    },
    {
      name: "Aditya Verma",
      role: "Lead Aptitude Trainer",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
      bio: "Aptitude specialist. Helped thousands of students master quantitative aptitude, logical reasoning systems, and competitive shortcut tricks.",
      linkedin: "#linkedin-aditya"
    },
    {
      name: "Meera Rao",
      role: "Senior Career Mentor",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
      bio: "Former lead recruiter at TCS. Mentors graduates on behavioral interviews, group discussions, and professional LinkedIn communication.",
      linkedin: "#linkedin-meera"
    },
    {
      name: "Sameer Deshpande",
      role: "Placement Coordinator",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
      bio: "Manages corporate relations. Works daily to expand CareerLaunch's network of MNC and startup hiring partners.",
      linkedin: "#linkedin-sameer"
    }
  ];

  const valueIcons = [BookOpen, Award, HeartHandshake, Lightbulb];

  return (
    <div id="about-page-content" className="space-y-20 pb-20">
      
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-navy-850 to-navy-700 text-white py-16" id="about-banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">About Us</h1>
          <div className="h-1 w-12 bg-brand-500 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Learn more about our core drive, academic vision, and the industry experts who guide you to secure your first corporate placement.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-mission-vision">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Mission Card */}
          <div className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col space-y-4" id="mission-card">
            <div className="bg-brand-50 text-brand-600 p-3.5 rounded-xl self-start">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-navy-850">Our Mission</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              "To empower students with industry-ready skills and help them achieve successful careers."
            </p>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              We bridge the gap between college education and actual corporate expectations by instilling confidence, practical coding experience, problem-solving habits, and precise communication techniques.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-navy-850 text-white p-8 rounded-2xl shadow-lg shadow-slate-200/50 flex flex-col space-y-4 relative overflow-hidden" id="vision-card">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500 rounded-full filter blur-3xl opacity-10" />
            <div className="bg-white/10 text-brand-300 p-3.5 rounded-xl self-start">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white">Our Vision</h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              "To become India's most trusted placement preparation academy."
            </p>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              We envision a world where every hard-working student can seamlessly transition into their professional life without standard structural roadblocks or unequal educational access.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-slate-50/45 border-y border-slate-100 py-16" id="about-values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-navy-800">Our Core Values</h2>
            <div className="h-1 w-10 bg-brand-500 mx-auto rounded-full" />
            <p className="text-slate-600 text-xs sm:text-sm">
              The fundamental pillars that govern our academic structure and interactions with students.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="values-grid">
            {values.map((val, idx) => {
              const IconComponent = valueIcons[idx % valueIcons.length];
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col space-y-3" id={`value-card-${idx}`}>
                  <div className="bg-brand-50 text-brand-600 p-2.5 rounded-lg self-start">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold font-display text-navy-800">{val.title}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="about-team">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-navy-800">Meet Our Team</h2>
          <div className="h-1 w-10 bg-brand-500 mx-auto rounded-full" />
          <p className="text-slate-600 text-xs sm:text-sm">
            Expert academic administrators and professional software mentors dedicated to structuring your career prep.
          </p>
        </div>

        {/* Center the 5 team members nicely (grid with responsive column layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8" id="team-members-grid">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center flex flex-col justify-between group hover:shadow-md hover:border-slate-200/80 transition-all duration-300"
              id={`team-member-${idx}`}
            >
              <div className="space-y-4">
                {/* Circular image */}
                <div className="relative mx-auto w-24 h-24 rounded-full overflow-hidden border-2 border-slate-100 group-hover:border-brand-500 transition-colors">
                  <img
                    src={member.image}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-navy-850">{member.name}</h3>
                  <p className="text-brand-600 text-[11px] font-bold uppercase tracking-wider">{member.role}</p>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">{member.bio}</p>
              </div>

              {/* LinkedIn icon link */}
              <div className="flex justify-center space-x-2 pt-4 mt-4 border-t border-slate-100">
                <a
                  href={member.linkedin}
                  className="p-1.5 text-slate-400 hover:text-brand-600 hover:bg-slate-50 rounded-md transition-all cursor-pointer"
                  aria-label={`LinkedIn profile for ${member.name}`}
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:info@careerlaunchacademy.com`}
                  className="p-1.5 text-slate-400 hover:text-brand-600 hover:bg-slate-50 rounded-md transition-all cursor-pointer"
                  aria-label={`Email ${member.name}`}
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
