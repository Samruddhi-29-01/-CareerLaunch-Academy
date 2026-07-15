import React, { useState } from "react";
import { GraduationCap, Phone, Mail, MapPin, Send, Facebook, Twitter, Linkedin, Instagram, Youtube, CheckCircle2 } from "lucide-react";

interface FooterProps {
  setActivePage: (page: string) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    
    setError("");
    setIsSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setIsSubscribed(false);
    }, 5000);
  };

  const handleLinkClick = (pageId: string) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-slate-300 pt-16 pb-8 border-t border-navy-850" id="global-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-5" id="footer-brand-info">
            <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => handleLinkClick("home")}>
              <div className="bg-brand-500 p-2 rounded-xl text-white shadow-md shadow-brand-500/20">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  CareerLaunch
                </span>
                <span className="block text-[10px] font-semibold text-brand-400 tracking-wider uppercase -mt-1 font-sans">
                  Academy
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering next-generation professionals with industry-ready coding, aptitude, and interview skills to launch successful careers with top companies.
            </p>
            <div className="flex items-center space-x-3 pt-2" id="footer-social-icons">
              <a href="#linkedin" className="p-2 bg-navy-800 hover:bg-brand-600 hover:text-white rounded-lg transition-all text-slate-400" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#twitter" className="p-2 bg-navy-800 hover:bg-brand-600 hover:text-white rounded-lg transition-all text-slate-400" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#youtube" className="p-2 bg-navy-800 hover:bg-brand-600 hover:text-white rounded-lg transition-all text-slate-400" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#instagram" className="p-2 bg-navy-800 hover:bg-brand-600 hover:text-white rounded-lg transition-all text-slate-400" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#facebook" className="p-2 bg-navy-800 hover:bg-brand-600 hover:text-white rounded-lg transition-all text-slate-400" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div id="footer-quick-links">
            <h3 className="font-display text-base font-semibold text-white tracking-wider uppercase mb-6 relative after:absolute after:bottom-[-8px] after:left-0 after:h-0.5 after:w-8 after:bg-brand-500">
              Quick Links
            </h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About Us" },
                { id: "courses", label: "Courses" },
                { id: "blog", label: "Blog" },
                { id: "gallery", label: "Gallery" },
                { id: "contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="hover:text-white hover:translate-x-1.5 transition-all duration-200 text-slate-400 text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Courses */}
          <div id="footer-courses-links">
            <h3 className="font-display text-base font-semibold text-white tracking-wider uppercase mb-6 relative after:absolute after:bottom-[-8px] after:left-0 after:h-0.5 after:w-8 after:bg-brand-500">
              Our Courses
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              {[
                { label: "Aptitude Preparation", page: "courses" },
                { label: "Java Programming", page: "courses" },
                { label: "Web Development", page: "courses" },
                { label: "Resume Building", page: "courses" },
                { label: "Mock Interviews & HR Prep", page: "courses" },
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(item.page)}
                    className="hover:text-white hover:translate-x-1.5 transition-all duration-200 text-slate-400 text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter & Contact */}
          <div className="space-y-6" id="footer-newsletter-section">
            <div>
              <h3 className="font-display text-base font-semibold text-white tracking-wider uppercase mb-5 relative after:absolute after:bottom-[-8px] after:left-0 after:h-0.5 after:w-8 after:bg-brand-500">
                Newsletter
              </h3>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Subscribe to our newsletter for free preparation guides, placement articles, and batch announcements.
              </p>
              
              <form onSubmit={handleSubscribe} className="relative mt-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your email"
                  className="w-full bg-navy-800 text-white placeholder-slate-500 text-sm pl-4 pr-12 py-3 rounded-xl border border-navy-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bg-brand-500 hover:bg-brand-600 text-white p-2 rounded-lg transition-all flex items-center justify-center cursor-pointer"
                  aria-label="Subscribe"
                  id="newsletter-submit-btn"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>

              {error && <p className="text-rose-400 text-xs mt-1.5 font-medium">{error}</p>}
              {isSubscribed && (
                <div className="flex items-center space-x-1.5 text-emerald-400 text-xs mt-2 bg-emerald-950/45 px-3 py-1.5 rounded-lg border border-emerald-900/30">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Subscribed successfully!</span>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-navy-800/80 space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-brand-400 shrink-0" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-brand-400 shrink-0" />
                <a href="mailto:info@careerlaunchacademy.com" className="hover:text-white transition-colors">
                  info@careerlaunchacademy.com
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <MapPin className="h-4 w-4 text-brand-400 shrink-0" />
                <span>Pune, Maharashtra, India</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-navy-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 space-y-4 sm:space-y-0" id="footer-bottom-bar">
          <p>© {currentYear} CareerLaunch Academy. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#sitemap" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
