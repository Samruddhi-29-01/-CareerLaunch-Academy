import React, { useState } from "react";
import { X, Eye, ChevronLeft, ChevronRight, Filter, Compass, Image as ImageIcon } from "lucide-react";
import { GalleryItem } from "../types";

export default function Gallery() {
  const items: GalleryItem[] = [
    {
      id: "class-1",
      title: "Interactive Classroom Aptitude Session",
      category: "Classroom Sessions",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600",
      description: "Our core batch solving numeric worksheets under senior aptitude trainer guidance."
    },
    {
      id: "workshop-1",
      title: "Hands-on Full-Stack Boot Camp",
      category: "Coding Workshops",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600",
      description: "Students designing frontend layouts and database configurations together in active labs."
    },
    {
      id: "drive-1",
      title: "Capgemini On-Campus Recruitment Drive",
      category: "Placement Drives",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=600",
      description: "Recruitment representatives conducting final rounds for graduating freshers."
    },
    {
      id: "success-1",
      title: "Alumni Celebrating Multiple Placements",
      category: "Student Success",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600",
      description: "Graduates celebrate securing multiple placements at top global service corporations."
    },
    {
      id: "cert-1",
      title: "Technical Certification Ceremony",
      category: "Certificates",
      image: "https://images.unsplash.com/photo-1589330694653-ded6df53f6ee?auto=format&fit=crop&q=80&w=600",
      description: "Verifying and presenting industry competency credentials to successful students."
    },
    {
      id: "event-1",
      title: "Annual Tech Seminar Keynote",
      category: "Events",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600",
      description: "Industry veterans delivering advice on machine learning pathways and system trends."
    },
    {
      id: "class-2",
      title: "Collaborative Study & Discussion Hours",
      category: "Classroom Sessions",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600",
      description: "Peer discussion groups solving puzzle grids and logical matrices."
    },
    {
      id: "workshop-2",
      title: "Live Java Mock Compilation Seminar",
      category: "Coding Workshops",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600",
      description: "Debugging algorithmic challenges on whiteboard modules for live feedback."
    },
    {
      id: "drive-2",
      title: "TCS Ninja Technical Screening Panel",
      category: "Placement Drives",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=600",
      description: "Candidates going through the live logic checks during regional placement drives."
    },
    {
      id: "success-2",
      title: "Acceptance Letter Handshakes",
      category: "Student Success",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600",
      description: "Our graduates receiving direct onboarding guidelines from HR directors."
    },
    {
      id: "cert-2",
      title: "Java Foundations Graduate Certificate",
      category: "Certificates",
      image: "https://images.unsplash.com/photo-1523289334724-4dc4ac85a045?auto=format&fit=crop&q=80&w=600",
      description: "Validating core database and backend programming proficiency milestones."
    },
    {
      id: "event-2",
      title: "Fireside Chat with Lead Tech Recruiter",
      category: "Events",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=600",
      description: "Q&A session on behavioral patterns and screening checklists."
    }
  ];

  const categories = [
    "All",
    "Classroom Sessions",
    "Coding Workshops",
    "Placement Drives",
    "Student Success",
    "Certificates",
    "Events"
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = items.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  const openLightbox = (item: GalleryItem) => {
    const originalIndex = items.findIndex((i) => i.id === item.id);
    setLightboxIndex(originalIndex);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    
    // Find previous item index in the FILTERED list for smooth progression
    const currentFilteredIdx = filteredItems.findIndex(i => i.id === items[lightboxIndex].id);
    const prevFilteredIdx = (currentFilteredIdx - 1 + filteredItems.length) % filteredItems.length;
    const newOriginalIndex = items.findIndex(i => i.id === filteredItems[prevFilteredIdx].id);
    setLightboxIndex(newOriginalIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;

    // Find next item index in the FILTERED list
    const currentFilteredIdx = filteredItems.findIndex(i => i.id === items[lightboxIndex].id);
    const nextFilteredIdx = (currentFilteredIdx + 1) % filteredItems.length;
    const newOriginalIndex = items.findIndex(i => i.id === filteredItems[nextFilteredIdx].id);
    setLightboxIndex(newOriginalIndex);
  };

  return (
    <div id="gallery-page-content" className="space-y-12 pb-20">
      
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-navy-850 to-navy-700 text-white py-16" id="gallery-banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">Our Gallery</h1>
          <div className="h-1 w-12 bg-brand-500 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Take a visual tour of our smart classrooms, energetic coding hackathons, busy placement drives, and graduation award events.
          </p>
        </div>
      </section>

      {/* Category Selection Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="gallery-filters">
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex flex-wrap justify-center gap-1.5 md:gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-brand-600 text-white shadow-sm shadow-brand-500/15"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-navy-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="gallery-grid-section">
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="gallery-grid">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className="group relative bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all duration-300"
                id={`gallery-item-${item.id}`}
              >
                {/* Image Wrap */}
                <div className="aspect-square w-full overflow-hidden bg-slate-50 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle dark tint slide-up overlay on hover */}
                  <div className="absolute inset-0 bg-navy-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-md p-3.5 rounded-full text-white scale-90 group-hover:scale-100 transition-transform">
                      <Eye className="h-5 w-5" />
                    </div>
                  </div>
                </div>

                {/* Meta details */}
                <div className="p-4 space-y-1 bg-white">
                  <span className="text-[10px] font-bold text-brand-600 uppercase tracking-wider block">
                    {item.category}
                  </span>
                  <h3 className="font-display text-sm font-bold text-navy-850 truncate group-hover:text-brand-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 max-w-sm mx-auto" id="gallery-empty">
            <ImageIcon className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <h4 className="text-base font-bold text-navy-800">No Gallery Items</h4>
            <p className="text-slate-500 text-xs mt-1">There are no items matching this filter category.</p>
          </div>
        )}
      </section>

      {/* Lightbox Overlay */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          id="gallery-lightbox"
        >
          {/* Close trigger */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-xl transition-colors cursor-pointer z-50"
            aria-label="Close Lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 bg-white/10 hover:bg-white/20 p-3 rounded-2xl text-white hover:scale-105 transition-all cursor-pointer z-50"
            aria-label="Previous Image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Core Content frame */}
          <div
            className="max-w-4xl w-full flex flex-col items-center space-y-4 px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[70vh] rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex justify-center bg-black">
              <img
                src={items[lightboxIndex].image}
                alt={items[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="object-contain max-h-[70vh] rounded-2xl max-w-full animate-in fade-in zoom-in-95 duration-200"
              />
            </div>
            
            {/* Visual caption under large preview */}
            <div className="text-center space-y-1 max-w-xl">
              <span className="text-[10px] font-bold text-brand-400 tracking-widest uppercase">
                {items[lightboxIndex].category}
              </span>
              <h3 className="text-lg font-display font-semibold text-white">
                {items[lightboxIndex].title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {items[lightboxIndex].description}
              </p>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 bg-white/10 hover:bg-white/20 p-3 rounded-2xl text-white hover:scale-105 transition-all cursor-pointer z-50"
            aria-label="Next Image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

    </div>
  );
}
