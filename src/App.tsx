import React, { useState, useEffect } from "react";
import { ArrowUp, Sparkles, X, CheckCircle2, Phone, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Courses from "./components/Courses";
import Blog from "./components/Blog";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

export default function App() {
  const [activePage, setActivePage] = useState<string>("home");
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);
  
  // Free Demo Form state
  const [demoForm, setDemoForm] = useState({ name: "", email: "", phone: "", slot: "Saturday 11:00 AM" });
  const [demoSuccess, setDemoSuccess] = useState<boolean>(false);
  const [demoError, setDemoError] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoForm.name || !demoForm.email || !demoForm.phone) {
      setDemoError("Please fill out all fields.");
      return;
    }
    if (!/^\d{10}$/.test(demoForm.phone)) {
      setDemoError("Please enter a valid 10-digit phone number.");
      return;
    }
    setDemoError("");
    setDemoSuccess(true);
  };

  const closeDemoModal = () => {
    setIsDemoModalOpen(false);
    setDemoSuccess(false);
    setDemoError("");
    setDemoForm({ name: "", email: "", phone: "", slot: "Saturday 11:00 AM" });
  };

  // Render correct page
  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <Home setActivePage={setActivePage} onOpenDemoModal={() => setIsDemoModalOpen(true)} />;
      case "about":
        return <About />;
      case "courses":
        return <Courses />;
      case "blog":
        return <Blog />;
      case "gallery":
        return <Gallery />;
      case "contact":
        return <Contact />;
      default:
        return <Home setActivePage={setActivePage} onOpenDemoModal={() => setIsDemoModalOpen(true)} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/30 selection:bg-brand-500/10" id="career-launch-app">
      {/* Sticky Top Header */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenDemoModal={() => setIsDemoModalOpen(true)}
      />

      {/* Main Pages viewport with transition animations */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            id="page-transition-wrapper"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Shared Footer */}
      <Footer setActivePage={setActivePage} />

      {/* Back to Top floating arrow */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 bg-brand-600 hover:bg-brand-700 text-white p-3 rounded-2xl shadow-xl hover:shadow-brand-500/20 z-40 transition-all cursor-pointer hover:-translate-y-1"
            aria-label="Scroll to top"
            id="back-to-top-btn"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Global Book Free Demo Modal */}
      <AnimatePresence>
        {isDemoModalOpen && (
          <div
            className="fixed inset-0 bg-slate-900/65 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeDemoModal}
            id="global-demo-modal"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header banner */}
              <div className="bg-gradient-to-tr from-navy-850 to-brand-700 text-white p-6 relative">
                <button
                  onClick={closeDemoModal}
                  className="absolute right-4 top-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center space-x-2 bg-white/15 px-3 py-1 rounded-full text-brand-200 text-[10px] font-bold uppercase tracking-wider self-start mb-2">
                  <Sparkles className="h-3 w-3" />
                  <span>Free Placement Masterclass</span>
                </div>
                <h3 className="text-xl font-bold font-display">Book a Free Demo Class</h3>
                <p className="text-xs text-brand-100 mt-1">Get real counseling, test worksheets, and live guidance.</p>
              </div>

              {/* Form Content / Success */}
              {demoSuccess ? (
                <div className="p-8 text-center space-y-4" id="demo-success-view">
                  <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full w-max mx-auto border border-emerald-100 shadow-sm">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold font-display text-navy-850">Demo Class Reserved!</h4>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      Thank you, <span className="font-semibold text-brand-600">{demoForm.name}</span>. Your reservation for the <span className="font-semibold text-navy-800">{demoForm.slot}</span> seat has been booked. A confirmation invitation along with the Google Meet link has been sent to <span className="font-semibold">{demoForm.email}</span>.
                    </p>
                  </div>
                  <div className="pt-2 text-xs text-slate-400 bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-center space-x-2">
                    <Calendar className="h-4 w-4 text-brand-500 shrink-0" />
                    <span>Join 5 mins early to avoid server queue lag!</span>
                  </div>
                  <button
                    onClick={closeDemoModal}
                    className="w-full bg-navy-800 hover:bg-navy-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors cursor-pointer mt-4"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} className="p-6 space-y-4.5" id="global-demo-form">
                  {demoError && (
                    <p className="text-rose-500 text-xs font-semibold bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-xl">
                      {demoError}
                    </p>
                  )}

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Pooja Deshpande"
                      value={demoForm.name}
                      onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                      className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. pooja@gmail.com"
                      value={demoForm.email}
                      onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                      className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Phone Number (10 digit)</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={demoForm.phone}
                      onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                      className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Preferred Masterclass Slot</label>
                    <select
                      value={demoForm.slot}
                      onChange={(e) => setDemoForm({ ...demoForm, slot: e.target.value })}
                      className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                    >
                      <option value="Saturday 11:00 AM">Saturday 11:00 AM (Aptitude Short Tricks)</option>
                      <option value="Sunday 04:00 PM">Sunday 04:00 PM (Live Mock Technical GD)</option>
                      <option value="Wednesday 06:30 PM">Wednesday 06:30 PM (Java Programming Core)</option>
                    </select>
                  </div>

                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-md shadow-brand-500/10 hover:shadow-lg cursor-pointer"
                    >
                      Reserve My Masterclass Seat
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
