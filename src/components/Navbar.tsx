import React, { useState, useEffect } from "react";
import { GraduationCap, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onOpenDemoModal: () => void;
}

export default function Navbar({ activePage, setActivePage, onOpenDemoModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "courses", label: "Courses" },
    { id: "blog", label: "Blog" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (pageId: string) => {
    setActivePage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3"
          : "bg-white py-4 border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-2.5 cursor-pointer group"
            id="nav-logo"
          >
            <div className="bg-gradient-to-tr from-navy-800 to-brand-500 p-2 rounded-xl text-white shadow-md shadow-brand-500/10 group-hover:scale-105 transition-transform duration-300">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight bg-gradient-to-r from-navy-800 to-navy-600 bg-clip-text text-transparent">
                CareerLaunch
              </span>
              <span className="block text-[10px] font-semibold text-brand-500 tracking-wider uppercase -mt-1 font-sans">
                Academy
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activePage === item.id
                    ? "text-brand-600 bg-brand-50/75"
                    : "text-slate-600 hover:text-navy-800 hover:bg-slate-50"
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Call-to-Action Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onOpenDemoModal}
              className="bg-navy-800 hover:bg-navy-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow-md flex items-center space-x-2 group cursor-pointer"
              id="nav-cta-btn"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-navy-800 p-2 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle menu"
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors flex items-center justify-between ${
                    activePage === item.id
                      ? "text-brand-600 bg-brand-50/75"
                      : "text-slate-600 hover:text-navy-800 hover:bg-slate-50"
                  }`}
                  id={`mobile-nav-item-${item.id}`}
                >
                  <span>{item.label}</span>
                  <div className={`h-1.5 w-1.5 rounded-full bg-brand-500 transition-opacity ${activePage === item.id ? "opacity-100" : "opacity-0"}`} />
                </button>
              ))}
              <div className="pt-4 border-t border-slate-100 px-4">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenDemoModal();
                  }}
                  className="w-full bg-navy-800 text-white px-5 py-3 rounded-xl text-center text-sm font-semibold hover:bg-navy-700 transition-colors shadow-sm flex items-center justify-center space-x-2"
                  id="mobile-nav-cta-btn"
                >
                  <span>Book Free Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
