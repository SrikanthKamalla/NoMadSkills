import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaMapMarkerAlt, FaExternalLinkAlt } from "react-icons/fa";

// --- IMAGE IMPORTS ---
import institute1logo from "../assets/institutelogo1.png";
import students1 from "../assets/institute1students.jpeg";

/* -------------------- DATA -------------------- */
const institutions = [
  {
    id: 1,
    name: "Vignan Degree & P.G College",
    location: "Guntur, Andhra Pradesh",
    affiliation: "Affiliated to Acharya Nagarjuna University",
    address: "Palakaluru Road, Guntur - 522009",
    website: "http://vignandegreecollege.ac.in/",
    logo: institute1logo,
    coverImage: students1,
  },
  // Add more colleges here to trigger the marquee effect automatically
];

/* -------------------- CARD COMPONENT -------------------- */

const InstituteCard = ({ data, isFeatured }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { name, location, affiliation, address, logo, coverImage, website } = data;

  return (
    <motion.div
      layout
      className={`relative bg-white rounded-2xl overflow-hidden group transition-all duration-300 ease-in-out
        ${isFeatured 
          ? "w-full max-w-5xl mx-auto flex flex-col md:flex-row shadow-xl border border-blue-100" // Featured Mode
          : "w-[320px] sm:w-[360px] flex-shrink-0 flex-col shadow-md border border-gray-100 hover:shadow-xl hover:border-blue-200" // Marquee Mode
        }
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      
      {/* 1. Cover Image Section */}
      <div className={`relative overflow-hidden ${isFeatured ? "w-full md:w-1/2 h-64 md:h-auto" : "h-48 w-full"}`}>
        <img 
          src={coverImage} 
          alt={`${name} campus`} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent" />
        
        {/* Logo Badge (Marquee Mode) */}
        {!isFeatured && (
           <div className="absolute bottom-4 left-4 h-14 w-14 rounded-xl border-2 border-white bg-white p-1 shadow-lg">
             <img src={logo} alt="logo" className="w-full h-full object-contain" />
           </div>
        )}
      </div>

      {/* 2. Content Section */}
      <div className={`p-6 md:p-10 flex flex-col justify-center ${isFeatured ? "w-full md:w-1/2 bg-white" : "w-full"}`}>
        
        {/* Header */}
        <div className="flex items-start gap-5 mb-5">
          {/* Logo (Featured Mode) */}
          {isFeatured && (
            <div className="h-20 w-20 flex-shrink-0 rounded-2xl border border-gray-100 p-2 bg-white shadow-sm">
               <img src={logo} alt="logo" className="w-full h-full object-contain" />
            </div>
          )}
          
          <div>
            <h3 className={`font-bold text-gray-900 leading-tight ${isFeatured ? "text-2xl md:text-3xl" : "text-lg line-clamp-2"}`}>
              {name}
            </h3>
            <div className="flex items-center gap-2 mt-2 text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full w-fit">
              <FaMapMarkerAlt className="w-3.5 h-3.5" />
              <span>{location}</span>
            </div>
          </div>
        </div>

        {/* Divider for Featured */}
        {isFeatured && <div className="h-px w-full bg-gray-100 my-6" />}

        {/* Details */}
        <div className="space-y-4 mb-8">
          <div className="flex gap-3 items-start">
            <FaUniversity className="text-blue-500 mt-1 flex-shrink-0 text-lg" />
            <div>
              <p className="text-sm md:text-base text-gray-800 font-semibold leading-snug">
                {affiliation}
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-500 pl-8 leading-relaxed">
            {address}
          </p>
        </div>

        {/* Action Button - Matches Parent CTA Gradient */}
        <div className={isFeatured ? "mt-auto" : ""}>
          <a 
            href={website}
            target="_blank" 
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 w-full rounded-xl font-semibold transition-all duration-300 shadow-md group-hover:shadow-lg
              ${isFeatured 
                ? "py-4 text-base text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700" 
                : "py-3 text-sm text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200"
              }`}
          >
            Visit Official Website
            <FaExternalLinkAlt className="text-xs" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

/* -------------------- MAIN COMPONENT -------------------- */

const PartnerColleges = () => {
  const isSinglePartner = institutions.length === 1;

  return (
    // bg-white ensures it stands out against the gray-50 parent background, 
    // or use bg-transparent to blend in.
    <section className="w-full bg-white py-20 relative z-10" aria-label="Partner Institutions">
      
      {/* Styles for Marquee Animation */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-container {
          display: flex;
          width: fit-content;
          animation: scroll 40s linear infinite;
        }
        .marquee-container:hover {
          animation-play-state: paused !important;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100 mb-4 uppercase tracking-wider">
            Our Ecosystem
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Partner Institutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We collaborate with visionary colleges to bridge the gap between academia and industry excellence.
          </p>
        </div>

        {/* Content Area */}
        <div className="w-full flex justify-center">
          {isSinglePartner ? (
            /* ---------------- SCENARIO 1: SINGLE CARD (STATIC & WIDE) ---------------- */
            <div className="w-full px-4">
              <InstituteCard data={institutions[0]} isFeatured={true} />
            </div>
          ) : (
            /* ---------------- SCENARIO 2: MARQUEE (SCROLLING) ---------------- */
            <div className="relative w-full overflow-hidden mask-linear-gradient">
              {/* Fade Edges for Smooth Marquee Look */}
              <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
              <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

              <div className="marquee-container gap-8 px-4 py-4">
                {/* Triple map for smooth looping */}
                {[...institutions, ...institutions, ...institutions].map((item, index) => (
                  <InstituteCard 
                    key={`${item.id}-${index}`} 
                    data={item} 
                    isFeatured={false} 
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PartnerColleges;