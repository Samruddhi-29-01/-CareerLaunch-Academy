import React, { useState } from "react";
import { Clock, BookOpen, Star, UserCheck, CheckCircle2, ArrowRight, X, Sparkles, GraduationCap } from "lucide-react";
import { Course } from "../types";

export default function Courses() {
  const coursesList: Course[] = [
    {
      id: "aptitude",
      title: "Aptitude Preparation",
      description: "Master the essential mathematical shortcuts, logical frameworks, and verbal skills mandatory for clearing the first screening round of any MNC.",
      duration: "6 Weeks",
      topics: ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability"],
      level: "Beginner to Advanced",
      rating: 4.8,
      enrolled: 1840,
      price: "₹3,499"
    },
    {
      id: "java",
      title: "Java Programming",
      description: "Understand the foundation of software development. Go from simple syntax variables to object-oriented structures, active projects, and system design basics.",
      duration: "8 Weeks",
      topics: ["Core Java", "OOP Principles", "Java Collections Framework", "Industry Capstone Projects"],
      level: "Intermediate",
      rating: 4.9,
      enrolled: 2450,
      price: "₹5,999"
    },
    {
      id: "webdev",
      title: "Web Development",
      description: "Build clean, production-ready, and interactive user interfaces using modern design protocols. Learn how to design layouts and deploy live applications.",
      duration: "8 Weeks",
      topics: ["HTML5 & CSS3 Architecture", "Modern JavaScript (ES6+)", "Responsive Design Frameworks", "Interactive Portfolio Deployment"],
      level: "Beginner to Intermediate",
      rating: 4.9,
      enrolled: 1980,
      price: "₹6,499"
    },
    {
      id: "resume",
      title: "Resume Building",
      description: "Optimize your professional documents for automated tracking systems (ATS). Craft professional bullet points and align your LinkedIn layout.",
      duration: "2 Weeks",
      topics: ["ATS-Optimized Resumes", "LinkedIn Profile Audits", "Tailored Cover Letter Blueprints"],
      level: "All Levels",
      rating: 4.7,
      enrolled: 1530,
      price: "₹1,499"
    },
    {
      id: "interviews",
      title: "Mock Interviews",
      description: "Simulate pressure-filled technical code panels and human resources discussions under the feedback of senior recruitment leaders.",
      duration: "3 Weeks",
      topics: ["Technical Whiteboard Reviews", "HR Behavioral Scenarios", "Active Group Discussion Hacks"],
      level: "Advanced Prep",
      rating: 4.9,
      enrolled: 1670,
      price: "₹2,999"
    }
  ];

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [enrollCourse, setEnrollCourse] = useState<Course | null>(null);
  const [enrollForm, setEnrollForm] = useState({ name: "", email: "", phone: "", stream: "Computer Science" });
  const [enrolledSuccess, setEnrolledSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollForm.name || !enrollForm.email || !enrollForm.phone) {
      setError("Please fill out all the fields.");
      return;
    }
    if (!/^\d{10}$/.test(enrollForm.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setError("");
    setEnrolledSuccess(true);
  };

  const handleCloseEnroll = () => {
    setEnrollCourse(null);
    setEnrolledSuccess(false);
    setEnrollForm({ name: "", email: "", phone: "", stream: "Computer Science" });
  };

  return (
    <div id="courses-page-content" className="space-y-16 pb-20">
      
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-navy-850 to-navy-700 text-white py-16" id="courses-banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">Our Courses</h1>
          <div className="h-1 w-12 bg-brand-500 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Choose from our specialized placement modules designed to help you clear aptitude screenings, technical coding tests, and HR discussions.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="courses-grid-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesList.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-lg hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
              id={`course-card-${course.id}`}
            >
              <div className="space-y-5">
                {/* Header Row */}
                <div className="flex justify-between items-center">
                  <span className="bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-1 rounded-full flex items-center space-x-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>{course.duration}</span>
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{course.level}</span>
                </div>

                {/* Course Details */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-display text-navy-850 hover:text-brand-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {course.description}
                  </p>
                </div>

                {/* Topics Covered */}
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-bold text-navy-800 uppercase tracking-wider">What you will learn:</p>
                  <ul className="space-y-1.5">
                    {course.topics.map((topic, index) => (
                      <li key={index} className="flex items-start space-x-2 text-xs text-slate-600">
                        <CheckCircle2 className="h-4 w-4 text-brand-500 shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metadata Rating & Enrolled */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs text-slate-500">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-slate-700">{course.rating}</span>
                    <span className="text-slate-400">({course.enrolled}+ ratings)</span>
                  </div>
                  <div className="flex items-center space-x-1 font-medium">
                    <UserCheck className="h-4 w-4 text-brand-500" />
                    <span>{course.enrolled}+ Enrolled</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-6 mt-6 border-t border-slate-50" id={`course-actions-${course.id}`}>
                <button
                  onClick={() => setSelectedCourse(course)}
                  className="bg-slate-50 hover:bg-slate-100 text-navy-800 text-xs font-semibold py-3 px-4 rounded-xl transition-all cursor-pointer text-center"
                  id={`course-more-${course.id}`}
                >
                  Learn More
                </button>
                <button
                  onClick={() => setEnrollCourse(course)}
                  className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold py-3 px-4 rounded-xl transition-all cursor-pointer text-center"
                  id={`course-enroll-${course.id}`}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learn More Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" id="learn-more-modal">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            {/* Header banner */}
            <div className="bg-gradient-to-r from-navy-850 to-brand-700 text-white p-6 relative">
              <button
                onClick={() => setSelectedCourse(null)}
                className="absolute right-4 top-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors cursor-pointer"
                aria-label="Close details"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center space-x-2 bg-white/15 px-3 py-1 rounded-full text-brand-200 text-[10px] font-bold uppercase tracking-wider self-start mb-2.5 w-max">
                <Sparkles className="h-3 w-3" />
                <span>Premium Academy Curriculum</span>
              </div>
              <h3 className="text-xl font-bold font-display">{selectedCourse.title}</h3>
              <p className="text-xs text-brand-100/90 mt-1">Placement prep module • {selectedCourse.duration}</p>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-navy-800 uppercase tracking-wider">Course Overview</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{selectedCourse.description}</p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-navy-800 uppercase tracking-wider">Detailed Syllabus Topics</h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {selectedCourse.topics.map((topic, idx) => (
                    <div key={idx} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="bg-brand-50 text-brand-600 h-6 w-6 rounded-lg flex items-center justify-center text-xs font-bold font-sans">
                        {idx + 1}
                      </div>
                      <span className="text-sm font-semibold text-slate-800">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-brand-50/50 rounded-2xl p-4 border border-brand-100/50 flex items-start space-x-3">
                <GraduationCap className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-bold text-navy-800">Placement Preparation Perks</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    This course includes lifetime access to class notes, 15+ numerical handouts, full placement resume checkups, and 2 mock interview slots.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedCourse(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Close Window
              </button>
              <button
                onClick={() => {
                  setEnrollCourse(selectedCourse);
                  setSelectedCourse(null);
                }}
                className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Proceed to Enroll
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enroll Now Modal */}
      {enrollCourse && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" id="enroll-modal">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            
            {/* Header banner */}
            <div className="bg-navy-850 text-white p-6 relative">
              <button
                onClick={handleCloseEnroll}
                className="absolute right-4 top-4 text-slate-400 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="text-lg font-bold font-display">Apply for Enrollment</h3>
              <p className="text-xs text-slate-300 mt-1">Course: <span className="text-brand-300 font-semibold">{enrollCourse.title}</span></p>
            </div>

            {/* Application Success / Form */}
            {enrolledSuccess ? (
              <div className="p-8 text-center space-y-4" id="enroll-success">
                <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full w-max mx-auto border border-emerald-100 shadow-sm">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold font-display text-navy-850">Application Submitted!</h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    Congratulations, your application for <span className="font-semibold text-brand-600">{enrollCourse.title}</span> has been received. Our admissions mentor will call you back within 24 hours to schedule your onboarding.
                  </p>
                </div>
                <button
                  onClick={handleCloseEnroll}
                  className="w-full bg-navy-800 hover:bg-navy-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors cursor-pointer mt-4"
                >
                  Finish
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="p-6 space-y-4" id="enroll-form">
                {error && (
                  <p className="text-rose-500 text-xs font-semibold bg-rose-50 border border-rose-100 px-3.5 py-2 rounded-xl">
                    {error}
                  </p>
                )}

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    required
                    value={enrollForm.name}
                    onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })}
                    placeholder="e.g. Rahul Deshmukh"
                    className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    value={enrollForm.email}
                    onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
                    placeholder="e.g. rahul@gmail.com"
                    className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Phone Number (10 digit)</label>
                  <input
                    type="tel"
                    required
                    value={enrollForm.phone}
                    onChange={(e) => setEnrollForm({ ...enrollForm, phone: e.target.value })}
                    placeholder="e.g. 9876543210"
                    className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Academic Stream</label>
                  <select
                    value={enrollForm.stream}
                    onChange={(e) => setEnrollForm({ ...enrollForm, stream: e.target.value })}
                    className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
                  >
                    <option value="Computer Science">Computer Science & IT</option>
                    <option value="Electrical / Electronics">Electrical & Electronics</option>
                    <option value="Mechanical / Civil">Mechanical / Civil</option>
                    <option value="Commerce / MBA">Commerce / MBA</option>
                    <option value="Other">Other Streams</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-md shadow-brand-500/10 hover:shadow-lg cursor-pointer"
                  >
                    Submit Enrollment Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
