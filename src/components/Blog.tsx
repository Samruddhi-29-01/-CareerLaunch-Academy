import React, { useState } from "react";
import { Search, Calendar, User, Clock, ArrowRight, X, Sparkles, BookOpen } from "lucide-react";
import { BlogPost } from "../types";

export default function Blog() {
  const posts: BlogPost[] = [
    {
      id: "interview-tips",
      title: "Top 10 Interview Tips",
      category: "Interviews",
      date: "July 12, 2026",
      author: "Vikram Sharma",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=500",
      excerpt: "Succeed in your upcoming placement interviews with our top 10 handpicked preparation hacks, from company profile research to answering tricky situational behavioral questions.",
      readTime: "5 min read",
      content: [
        "1. Thoroughly Research the Company: Never enter an interview blank. Study the company's product lines, core business model, and recent news press releases.",
        "2. Master your Projects: Be ready to explain your final year projects in detail. Use the STAR methodology (Situation, Task, Action, Result) to frame your contributions.",
        "3. Perfect the 'Tell Me About Yourself' pitch: Prepare a concise 2-minute elevator pitch detailing your stream, coding experience, notable projects, and interest in the company.",
        "4. Revise Core Fundamentals: For tech interviews, ensure your foundations in Object-Oriented Programming (OOP), DBMS, and Basic Data Structures are crystal clear.",
        "5. Keep the STAR Framework Close: Answer behavioral questions by explaining the exact Context, the Task at hand, what Actions you initiated, and the Quantifiable Results.",
        "6. Always Ask Questions: At the end of the round, ask smart questions about the team culture, technologies used in their pipeline, or typical day-to-day work.",
        "7. Mind Your Body Language: Maintain healthy eye contact, nod to signify active listening, and sit with a confident upright posture.",
        "8. Speak Your Logic Out Loud: In coding rounds, explain your thinking process while drafting the algorithm. Recruiters value approach as much as raw compilation.",
        "9. Maintain Professionalism: Dress in clean, well-ironed formal wear and join the online virtual call or offline room at least 10 minutes prior to schedule.",
        "10. Follow up with gratitude: Send a professional thank-you email to your recruiter within 24 hours of completing the interview rounds."
      ]
    },
    {
      id: "ats-resume",
      title: "How to Build an ATS-Friendly Resume",
      category: "Resume",
      date: "July 08, 2026",
      author: "Meera Rao",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=500",
      excerpt: "Learn how Applicant Tracking Systems (ATS) screen candidate resumes, and discover formatting tips to ensure your resume reaches real recruiters.",
      readTime: "4 min read",
      content: [
        "Applicant Tracking Systems (ATS) are used by over 95% of Fortune 500 companies to filter out resumes that don't match the required criteria. Here is how you can optimize yours:",
        "• Avoid Non-Standard Layouts: Do not use complex graphical borders, skill-level sliders, charts, tables, or columns. Stick to a clean, single-column document flowing top-to-bottom.",
        "• Use Standard Section Headers: Stick to universal headers like 'Education', 'Work Experience', 'Technical Skills', and 'Projects'. Creative names can confuse parsers.",
        "• Incorporate Job Keywords: Scan the targeted job description and align your technical skills and project descriptions to include matching keywords (e.g. 'Java Collections', 'REST APIs').",
        "• Use PDF or DOCX format: Standard PDF formats are universally parsable. Ensure your text isn't embedded inside an image.",
        "• Focus on Action Verbs & Metrics: Start every bullet point with an action verb (e.g., 'Engineered', 'Optimized', 'Resolved') and supply clear, measurable metrics where possible (e.g., 'reduced render latency by 15%')."
      ]
    },
    {
      id: "coding-resources",
      title: "Best Coding Resources for Beginners",
      category: "Coding",
      date: "July 02, 2026",
      author: "Sneha Patil",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=500",
      excerpt: "Confused about where to start learning code? We break down the absolute best platforms, books, and practice trackers for aspiring software engineers.",
      readTime: "6 min read",
      content: [
        "Embarking on a software engineering journey can feel overwhelming due to the sheer volume of choices. Here are our recommended entry channels:",
        "1. For Basic Java & OOP: Read 'Head First Java' for intuitive conceptual mapping, or follow Oracle's official tutorial trails to build early syntax discipline.",
        "2. For Web Development: MDN Web Docs is the absolute gold standard for HTML, CSS, and vanilla JS. Pair it with interactive exercises on freeCodeCamp.",
        "3. For Practicing Algorithms: Start with easy-tagged problems on HackerRank to master simple loops and array sorting, then move onto LeetCode patterns for DSA mastery.",
        "4. For Project Inspiration: Browse GitHub's Explore page or build utility clones. Hosting a live deployment on Vercel or Netlify is the single best proof of your development skill."
      ]
    },
    {
      id: "hr-questions",
      title: "Common HR Interview Questions",
      category: "Interviews",
      date: "June 25, 2026",
      author: "Meera Rao",
      image: "https://images.unsplash.com/photo-1521791136364-7286d35243dd?auto=format&fit=crop&q=80&w=500",
      excerpt: "Prepare perfect responses for recurring behavioral questions like 'What is your strength?' and 'Why should we hire you?' with expert-approved answer structures.",
      readTime: "4 min read",
      content: [
        "Technical competence gets you to the table, but HR behavioral rounds decide if you get the offer letter. Here is how to answer key questions:",
        "• 'What is your greatest weakness?': Do not say 'I am a perfectionist' (this sounds fake). Name a genuine, non-critical weakness (e.g., 'public presentation anxiety') and explain the concrete steps you are currently taking to solve it.",
        "• 'Why should we hire you?': Connect your personal skill achievements directly to the company's job requirement. Detail how your training (like Java Projects or Web deployments) matches their open engineering vacancies.",
        "• 'Where do you see yourself in 5 years?': Express a commitment to grow technically and professionally. Show your desire to evolve into a leadership or senior development role within the same company."
      ]
    },
    {
      id: "campus-placements",
      title: "How to Crack Campus Placements",
      category: "Placements",
      date: "June 18, 2026",
      author: "Sameer Deshpande",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=500",
      excerpt: "An end-to-end strategic timeline guide for engineering and degree graduates on how to prepare, apply, and clear competitive campus recruitment drives.",
      readTime: "7 min read",
      content: [
        "Campus recruitment drives are highly fast-paced. A structured timeline is your single greatest asset:",
        "• Phase 1 (Months 1-2): Dedicate this phase strictly to quantitative aptitude and basic puzzle-solving. Clear the threshold score so you never get eliminated in screening tests.",
        "• Phase 2 (Months 3-4): Master one core object-oriented language (e.g., Java or Python) along with essential data structures (Arrays, Lists, Stacks, Queues, Maps).",
        "• Phase 3 (Month 5): Build two solid portfolio projects. Do not copy paste. Understand every single line of your repository structure.",
        "• Phase 4 (Month 6): Practice mock interviews, assemble your ATS-optimized resume, review past placement papers, and stay alert to placement notifications."
      ]
    }
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  const categories = ["All", "Interviews", "Resume", "Coding", "Placements"];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div id="blog-page-content" className="space-y-16 pb-20">
      
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-navy-850 to-navy-700 text-white py-16" id="blog-banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">Our Blog</h1>
          <div className="h-1 w-12 bg-brand-500 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Stay ahead of recruiters with articles, preparation tips, resume checklists, and guidebooks written by our industry coaches.
          </p>
        </div>
      </section>

      {/* Filter and Search controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="blog-filters-section">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Category Chips */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto" id="blog-category-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-brand-600 text-white shadow-sm shadow-brand-500/10"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-navy-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:max-w-sm" id="blog-search-box">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search placement guides..."
              className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-brand-500 focus:bg-white focus:ring-1 focus:ring-brand-500 transition-all text-slate-800"
            />
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          </div>

        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="blog-posts-grid-section">
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blog-posts-grid">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                id={`blog-card-${post.id}`}
              >
                <div>
                  {/* Blog Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-brand-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  {/* Blog Meta & Title */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center space-x-4 text-slate-400 text-xs font-medium">
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        <span>{post.date}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <User className="h-3.5 w-3.5 text-slate-400" />
                        <span>{post.author}</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-bold font-display text-navy-850 hover:text-brand-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-6 pt-0 border-t border-slate-50 flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-medium flex items-center space-x-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{post.readTime}</span>
                  </span>
                  <button
                    onClick={() => setActiveArticle(post)}
                    className="text-brand-600 hover:text-brand-700 font-bold flex items-center space-x-1 group cursor-pointer"
                    id={`blog-read-more-${post.id}`}
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 max-w-md mx-auto" id="blog-empty-state">
            <Search className="h-8 w-8 text-slate-300 mx-auto mb-3" />
            <h4 className="text-base font-bold text-navy-800">No Articles Found</h4>
            <p className="text-slate-500 text-xs mt-1">We couldn't find any articles matching your search query.</p>
          </div>
        )}
      </section>

      {/* Detailed Article Modal overlay */}
      {activeArticle && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" id="article-modal">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            {/* Header / Cover Image */}
            <div className="relative h-56 sm:h-64 bg-slate-100">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="bg-brand-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm w-max mb-2.5">
                  {activeArticle.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display leading-tight">{activeArticle.title}</h3>
                
                <div className="flex items-center space-x-4 text-xs font-medium text-slate-300 mt-2">
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{activeArticle.date}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <User className="h-3.5 w-3.5" />
                    <span>Written by {activeArticle.author}</span>
                  </span>
                  <span>• {activeArticle.readTime}</span>
                </div>
              </div>

              <button
                onClick={() => setActiveArticle(null)}
                className="absolute right-4 top-4 text-white/95 hover:text-white bg-black/40 hover:bg-black/60 p-2 rounded-lg transition-colors cursor-pointer"
                aria-label="Close article"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-5 max-h-[50vh] overflow-y-auto">
              {activeArticle.content.map((paragraph, index) => {
                if (paragraph.startsWith("• ") || paragraph.match(/^\d+\./)) {
                  return (
                    <p key={index} className="text-sm text-slate-700 leading-relaxed font-semibold pl-2">
                      {paragraph}
                    </p>
                  );
                }
                return (
                  <p key={index} className="text-sm text-slate-600 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}

              <div className="bg-brand-50 rounded-2xl p-4 border border-brand-100/50 flex items-start space-x-3 mt-4">
                <BookOpen className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-bold text-navy-800">Learn directly from the Author</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Would you like to master these techniques in interactive sessions? CareerLaunch Academy features weekly live workshops led directly by {activeArticle.author}. Explore our courses page to register!
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveArticle(null)}
                className="bg-navy-800 hover:bg-navy-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Done Reading
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
