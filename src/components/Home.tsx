import React from "react";
import { ArrowRight, Star, Award, ShieldCheck, FileSpreadsheet, Users, UserCheck, Play, Briefcase, Sparkles, Quote, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { Testimonial } from "../types";

interface HomeProps {
  setActivePage: (page: string) => void;
  onOpenDemoModal: () => void;
}

export default function Home({ setActivePage, onOpenDemoModal }: HomeProps) {
  
  const stats = [
    { value: "5000+", label: "Students Trained", desc: "Aptitude & technical preparation" },
    { value: "95%", label: "Placement Success", desc: "Laid path to dream corporate careers" },
    { value: "50+", label: "Industry Mentors", desc: "From companies like Microsoft, TCS & Amazon" },
    { value: "100+", label: "Hiring Partners", desc: "Active network recruiting our fresh graduates" },
  ];

  const benefits = [
    {
      title: "Expert Trainers",
      description: "Learn from veterans who have cleared national aptitude tests and have years of corporate engineering experience.",
      icon: Award,
      color: "from-blue-500 to-indigo-600 bg-blue-50 text-blue-600"
    },
    {
      title: "Practical Learning",
      description: "No boring slides. Code in live compiler workspaces, solve curated aptitude worksheets, and build end-to-end projects.",
      icon: Play,
      color: "from-sky-400 to-blue-500 bg-sky-50 text-sky-600"
    },
    {
      title: "Mock Interviews",
      description: "Eliminate final-round anxiety. Face mock technical and HR interviews matching patterns of Google, TCS, Infosys, and more.",
      icon: Users,
      color: "from-indigo-500 to-purple-600 bg-indigo-50 text-indigo-600"
    },
    {
      title: "Placement Assistance",
      description: "Get direct recruitment links, referrals, and campus placement notifications tailored to your specific stream.",
      icon: UserCheck,
      color: "from-emerald-400 to-teal-500 bg-emerald-50 text-emerald-600"
    },
    {
      title: "Resume Reviews",
      description: "Build an ATS-optimized single-page resume with individual profiling, GitHub representation, and portfolio projects.",
      icon: FileSpreadsheet,
      color: "from-violet-400 to-purple-500 bg-violet-50 text-violet-600"
    },
    {
      title: "Flexible Learning",
      description: "Access recorded backup sessions, offline coding portals, and a high-speed preparation dashboard any time of day.",
      icon: ShieldCheck,
      color: "from-pink-400 to-rose-500 bg-pink-50 text-rose-600"
    }
  ];

  const testimonials: Testimonial[] = [
    {
      name: "Saurabh Deshmukh",
      role: "Software Engineer",
      company: "Cognizant",
      quote: "The quantitative aptitude short tricks and mock interviews at CareerLaunch changed everything for me. I felt fully relaxed and prepared during the real corporate rounds. Highly recommended!",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
      rating: 5
    },
    {
      name: "Anjali Kulkarni",
      role: "Associate Java Dev",
      company: "Capgemini",
      quote: "As an ECE student, I was highly concerned about coding placements. Their Java Programming course starts from absolute ground zero. The project-based learning structure gave me true confidence.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      rating: 5
    },
    {
      name: "Rohan Nair",
      role: "System Engineer",
      company: "TCS Ninja",
      quote: "The ATS resume templates and LinkedIn optimization guides here are fantastic! I received interview invites from three companies within a week of updating my application profile.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      rating: 5
    }
  ];

  const partners = [
    "TCS", "Infosys", "Wipro", "Cognizant", "Capgemini", "Accenture"
  ];

  const handleNavigate = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="home-page-content">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white pt-20 pb-24 md:pt-28 md:pb-32" id="hero-section">
        {/* Background decorative grids */}
        <div className="absolute inset-0 z-0 opacity-40 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-200 rounded-full filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-indigo-200 rounded-full filter blur-3xl opacity-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8" id="hero-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 bg-brand-100/80 border border-brand-200/50 px-4 py-1.5 rounded-full text-brand-700 text-xs font-semibold uppercase tracking-wider"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>India's Leading Placement Academy</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-navy-850 leading-[1.1]"
              >
                Launch Your Career <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 bg-clip-text text-transparent">
                  with Confidence
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl"
              >
                Learn coding, aptitude, interview skills, and resume building from industry experts. Master the core criteria demanded by MNC recruiters and scale-up companies.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 pt-2"
                id="hero-cta-buttons"
              >
                <button
                  onClick={() => handleNavigate("courses")}
                  className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-brand-500/20 hover:shadow-xl flex items-center justify-center space-x-2 cursor-pointer"
                  id="hero-courses-btn"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  onClick={onOpenDemoModal}
                  className="bg-white hover:bg-slate-50 text-navy-800 border-2 border-slate-200 hover:border-slate-300 px-8 py-4 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
                  id="hero-demo-btn"
                >
                  <span>Book Free Demo</span>
                </button>
              </motion.div>

              {/* Trust Badge / Brands */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="pt-6 border-t border-slate-200/80"
                id="hero-brand-partners"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Our Alumni Work at Leading Brands</p>
                <div className="flex flex-wrap gap-x-6 gap-y-3 items-center">
                  {partners.map((partner, index) => (
                    <span key={index} className="text-sm font-display font-extrabold text-slate-400 tracking-wider">
                      {partner}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Hero Right Visual Column */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center" id="hero-right">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/80 border border-slate-100"
              >
                {/* Visual card mimicking a dashboard */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-tr from-navy-850 to-brand-700 p-6 flex flex-col justify-between text-white mb-6">
                  <div className="flex justify-between items-start">
                    <div className="bg-white/15 p-2.5 rounded-lg backdrop-blur-md">
                      <GraduationCap className="h-6 w-6 text-brand-200" />
                    </div>
                    <span className="bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      Live Academy
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-display leading-snug">Career Placement Training Batch 2026</h3>
                    <p className="text-xs text-brand-100 mt-1 opacity-85">Aptitude, Core Java, DSA & System Interviews</p>
                  </div>
                </div>

                {/* Simulated Quick Action stats */}
                <div className="space-y-4">
                  <div className="bg-slate-50/80 hover:bg-slate-50 p-3.5 rounded-xl border border-slate-100/50 flex items-center justify-between transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-400">Total Enrollment This Month</p>
                        <p className="text-sm font-bold text-navy-800">420+ New Students Joined</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">+22%</span>
                  </div>

                  <div className="bg-slate-50/80 hover:bg-slate-50 p-3.5 rounded-xl border border-slate-100/50 flex items-center justify-between transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-400">Hiring Partners Drive</p>
                        <p className="text-sm font-bold text-navy-800">12 MNC drives scheduled</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">ACTIVE</span>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-white border-y border-slate-100 py-12" id="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y-2 lg:divide-y-0 lg:divide-x divide-slate-100">
            {stats.map((stat, idx) => (
              <div key={idx} className="pt-6 lg:pt-0 lg:px-6 text-center space-y-1" id={`stat-box-${idx}`}>
                <p className="text-3xl sm:text-4xl font-extrabold text-navy-800 font-display tracking-tight bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-slate-800">{stat.label}</p>
                <p className="text-xs text-slate-500 leading-snug">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "Why Choose Us" Section */}
      <section className="py-20 md:py-24 bg-slate-50/40" id="why-choose-us-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-800">
              Why CareerLaunch Academy?
            </h2>
            <div className="h-1 w-12 bg-brand-500 mx-auto rounded-full" />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We focus on practical competence, strategic templates, and individual readiness. We don't just provide courses; we structure your transition from classrooms to corporations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="why-choose-us-cards">
            {benefits.map((benefit, idx) => {
              const IconComp = benefit.icon;
              return (
                <div
                  key={idx}
                  className="bg-white hover:bg-slate-50/50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                  id={`why-card-${idx}`}
                >
                  <div className="space-y-4">
                    <div className={`inline-flex p-3.5 rounded-xl bg-gradient-to-tr ${benefit.color} shadow-sm group-hover:scale-105 transition-transform`}>
                      <IconComp className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold font-display text-navy-800">{benefit.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-24 bg-white" id="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-800">
              Hear From Our Achievers
            </h2>
            <div className="h-1 w-12 bg-brand-500 mx-auto rounded-full" />
            <p className="text-slate-600 text-sm sm:text-base">
              Real stories from our students who graduated and transformed their career dreams into physical placements.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="testimonials-cards-grid">
            {testimonials.map((test, idx) => (
              <div
                key={idx}
                className="bg-slate-50/80 hover:bg-slate-50/30 p-8 rounded-2xl border border-slate-100/60 relative flex flex-col justify-between"
                id={`testimonial-${idx}`}
              >
                <div className="absolute top-6 right-6 text-brand-100 select-none">
                  <Quote className="h-10 w-10 shrink-0" />
                </div>
                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex space-x-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed italic relative z-10">
                    "{test.quote}"
                  </p>
                </div>

                <div className="flex items-center space-x-3.5 pt-6 mt-6 border-t border-slate-200/50">
                  <img
                    src={test.image}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-full object-cover border border-brand-100 shadow-sm"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-navy-850 font-display">{test.name}</h4>
                    <p className="text-xs text-slate-500 font-medium">{test.role} at <span className="text-brand-600 font-semibold">{test.company}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="bg-navy-900 text-white relative overflow-hidden py-16 md:py-20" id="cta-section">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600 rounded-full filter blur-3xl opacity-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-800 rounded-full filter blur-3xl opacity-15" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6 max-w-4xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight">
            Ready to Begin Your Career Journey?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Take our assessment test, speak to our expert career mentors, and get premium preparation structures that help you pass tests in one go.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4" id="cta-buttons">
            <button
              onClick={() => handleNavigate("courses")}
              className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-md shadow-brand-500/10 cursor-pointer"
              id="cta-enroll-btn"
            >
              Enroll Now
            </button>
            <button
              onClick={() => handleNavigate("contact")}
              className="bg-navy-800 hover:bg-navy-750 text-white border border-navy-700 px-8 py-3.5 rounded-xl font-semibold transition-all cursor-pointer"
              id="cta-contact-btn"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
