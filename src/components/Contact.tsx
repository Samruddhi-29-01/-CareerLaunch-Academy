import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2, Navigation, Compass, AlertCircle, Copy, Check } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "Aptitude Preparation",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [copiedText, setCopiedText] = useState("");

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.message) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!/^\d{10}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      course: "Aptitude Preparation",
      message: ""
    });
    setSubmitted(false);
  };

  return (
    <div id="contact-page-content" className="space-y-16 pb-20">
      
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-navy-850 to-navy-700 text-white py-16" id="contact-banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">Contact Us</h1>
          <div className="h-1 w-12 bg-brand-500 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Have questions about upcoming batches, fee structures, or eligibility criteria? Reach out to our team directly.
          </p>
        </div>
      </section>

      {/* Main Grid Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="contact-grid-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Details & Visual Map Mockup */}
          <div className="lg:col-span-5 space-y-8" id="contact-left-col">
            
            {/* Quick Cards */}
            <div className="space-y-4" id="contact-details-cards">
              {/* Phone Card */}
              <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="bg-brand-50 text-brand-600 p-3 rounded-xl shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</p>
                    <p className="text-sm font-bold text-navy-850 mt-0.5">+91 9876543210</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy("+919876543210", "phone")}
                  className="p-1.5 hover:bg-slate-50 text-slate-400 hover:text-brand-600 rounded-lg transition-all cursor-pointer"
                  title="Copy Phone"
                >
                  {copiedText === "phone" ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              {/* Email Card */}
              <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="bg-brand-50 text-brand-600 p-3 rounded-xl shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</p>
                    <a href="mailto:info@careerlaunchacademy.com" className="text-sm font-bold text-navy-850 hover:text-brand-600 transition-colors mt-0.5 block">
                      info@careerlaunchacademy.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy("info@careerlaunchacademy.com", "email")}
                  className="p-1.5 hover:bg-slate-50 text-slate-400 hover:text-brand-600 rounded-lg transition-all cursor-pointer"
                  title="Copy Email"
                >
                  {copiedText === "email" ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              {/* Address Card */}
              <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="bg-brand-50 text-brand-600 p-3 rounded-xl shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Office Address</p>
                    <p className="text-sm font-bold text-navy-850 mt-0.5">Pune, Maharashtra, India</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy("Pune, Maharashtra, India", "address")}
                  className="p-1.5 hover:bg-slate-50 text-slate-400 hover:text-brand-600 rounded-lg transition-all cursor-pointer"
                  title="Copy Address"
                >
                  {copiedText === "address" ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Google Maps Visual SVG Mockup */}
            <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-4" id="google-maps-mock-card">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <div className="flex items-center space-x-1.5">
                  <Navigation className="h-4 w-4 text-brand-500" />
                  <span className="font-bold text-navy-800">Pune Head Office Locator</span>
                </div>
                <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">FC Road, Shivajinagar</span>
              </div>

              {/* High Quality Map Vector SVG */}
              <div className="relative aspect-[16/11] bg-slate-100 rounded-2xl overflow-hidden border border-slate-150">
                <svg viewBox="0 0 400 250" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  {/* Background/Water body */}
                  <rect width="400" height="250" fill="#e8ece9" />
                  
                  {/* Mula-Mutha River flow */}
                  <path d="M 0,220 C 100,210 180,180 250,140 C 310,105 360,60 400,20 L 400,0 L 0,0 Z" fill="#c4e3f3" opacity="0.8" />
                  
                  {/* Park Zones (Sambhaji Park/Kamla Nehru Park area mocks) */}
                  <rect x="30" y="40" width="80" height="60" rx="10" fill="#d2ebd4" />
                  <circle cx="280" cy="80" r="25" fill="#d2ebd4" />
                  <circle cx="330" cy="190" r="35" fill="#d2ebd4" />

                  {/* Road Vectors */}
                  <path d="M 0,100 L 400,100" stroke="#ffffff" strokeWidth="8" fill="none" />
                  <path d="M 150,0 L 150,250" stroke="#ffffff" strokeWidth="8" fill="none" />
                  <path d="M 0,100 L 400,100" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 2" fill="none" />
                  <path d="M 150,0 L 150,250" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 2" fill="none" />
                  
                  {/* Diagonal connecting road (FC Road mock) */}
                  <path d="M 40,0 L 260,250" stroke="#ffffff" strokeWidth="10" fill="none" />
                  <path d="M 40,0 L 260,250" stroke="#b9c6d2" strokeWidth="1" strokeDasharray="3" fill="none" />

                  {/* Subway stations/Railway lines */}
                  <path d="M 0,170 C 120,170 200,190 400,200" stroke="#e2e8f0" strokeWidth="3" fill="none" />
                  <path d="M 0,170 C 120,170 200,190 400,200" stroke="#64748b" strokeWidth="1" strokeDasharray="5" fill="none" />

                  {/* Secondary Streets */}
                  <path d="M 30,140 L 150,140" stroke="#ffffff" strokeWidth="4" fill="none" />
                  <path d="M 150,60 L 320,60" stroke="#ffffff" strokeWidth="5" fill="none" />
                  
                  {/* Pin Circle Highlight */}
                  <circle cx="150" cy="100" r="45" fill="#0ea5e9" fillOpacity="0.08" />
                  <circle cx="150" cy="100" r="20" fill="#0ea5e9" fillOpacity="0.18" />
                  
                  {/* Map Pin */}
                  <g transform="translate(150, 100)">
                    {/* Shadow */}
                    <ellipse cx="0" cy="0" rx="5" ry="2.5" fill="#1e293b" fillOpacity="0.3" />
                    {/* Pin Shape */}
                    <path d="M 0,-18 C -6,-18 -10,-14 -10,-8 C -10,-1 -1,-0.5 0,0 C 1,-0.5 10,-1 10,-8 C 10,-14 6,-18 0,-18 Z" fill="#0284c7" />
                    {/* Inner cap dot */}
                    <circle cx="0" cy="-9" r="3.5" fill="#ffffff" />
                  </g>

                  {/* Text Markers */}
                  <text x="165" y="94" fontFamily="sans-serif" fontSize="9" fontWeight="bold" fill="#0f172a">CareerLaunch Academy</text>
                  <text x="165" y="104" fontFamily="sans-serif" fontSize="7" fontWeight="bold" fill="#64748b">Admissions Office</text>
                  
                  <text x="50" y="70" fontFamily="sans-serif" fontSize="7" fill="#84a587" transform="rotate(-15, 50, 70)">Shivajinagar Park</text>
                  <text x="50" y="112" fontFamily="sans-serif" fontSize="7" fill="#64748b">Fergusson College Rd</text>
                  <text x="220" y="15" fontFamily="sans-serif" fontSize="7" fill="#497893" transform="rotate(10, 220, 15)">Mula River</text>
                </svg>

                {/* Map Control Buttons overlay */}
                <div className="absolute right-3.5 bottom-3.5 flex flex-col space-y-1">
                  <button className="bg-white text-slate-700 h-7 w-7 rounded-lg shadow-md border border-slate-100 font-bold flex items-center justify-center text-sm cursor-pointer hover:bg-slate-50 transition-colors">+</button>
                  <button className="bg-white text-slate-700 h-7 w-7 rounded-lg shadow-md border border-slate-100 font-bold flex items-center justify-center text-sm cursor-pointer hover:bg-slate-50 transition-colors">-</button>
                </div>

                <div className="absolute left-3.5 top-3.5 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-md border border-slate-100/50 flex items-center space-x-1.5">
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                  <span className="text-[9px] font-bold text-slate-700 uppercase tracking-wide">Live Office Location</span>
                </div>
              </div>

              {/* Action Button to copy directions */}
              <button
                onClick={() => handleCopy("Pune, Maharashtra, India", "directions")}
                className="w-full bg-slate-50 hover:bg-slate-100/80 border border-slate-200/60 text-navy-800 py-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center space-x-2 cursor-pointer"
                id="maps-get-directions-btn"
              >
                <Compass className="h-4 w-4 text-brand-600" />
                <span>{copiedText === "directions" ? "Coordinates Copied!" : "Get Driving Directions"}</span>
              </button>
            </div>

          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-sm" id="contact-right-col">
            {submitted ? (
              <div className="py-12 text-center space-y-5 animate-in fade-in duration-200" id="contact-success-state">
                <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full w-max mx-auto border border-emerald-100 shadow-sm">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-display text-navy-850">Message Sent Successfully!</h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-brand-600">{form.name}</span>! Your placement inquiry for our <span className="font-semibold text-brand-600">{form.course}</span> course has been received. Our career counselor will connect with you at <span className="font-semibold">{form.email}</span> within 12 hours.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="bg-navy-800 hover:bg-navy-700 text-white font-semibold px-6 py-2.5 rounded-xl text-xs transition-colors cursor-pointer mt-4"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-navy-850">Send an Inquiry</h2>
                  <p className="text-xs sm:text-sm text-slate-500">Fill in the application parameters below and our counselors will schedule a free online call.</p>
                </div>

                {error && (
                  <div className="flex items-center space-x-2 bg-rose-50 border border-rose-100 text-rose-600 p-3 rounded-xl text-xs font-medium">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Patil"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. anand@gmail.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Phone Number * (10 digit)</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Course Interested</label>
                    <select
                      value={form.course}
                      onChange={(e) => setForm({ ...form, course: e.target.value })}
                      className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                    >
                      <option value="Aptitude Preparation">Aptitude Preparation (6 Weeks)</option>
                      <option value="Java Programming">Java Programming (8 Weeks)</option>
                      <option value="Web Development">Web Development (8 Weeks)</option>
                      <option value="Resume Building">Resume Building (2 Weeks)</option>
                      <option value="Mock Interviews">Mock Interviews (3 Weeks)</option>
                      <option value="General Query">General Career Mentorship</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your educational background and placement target..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-md shadow-brand-500/10 hover:shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Submit Form</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
