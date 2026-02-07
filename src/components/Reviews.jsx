import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaStar, FaGoogle, FaQuoteLeft } from "react-icons/fa";

/* -------------------- DATA -------------------- */
const reviews = [
  {
    name: "Vincent Rathan Jamallamudi",
    rating: 5,
    review: "I completely understand the session. And I want to improve my coding skills.",
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjXbVXxe0BK293o9EGNeaoBn3M7F1Xadl_yBDflEvquxBZrriOVV=s64-c-rp-mo-br100",
  },
  {
    name: "Anusha Mathangi",
    rating: 5,
    review:
      "Good trainer, helps alot in searching codes and giving assignments to improve our coding skills",
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjUyPNGYDIszUezZov9zM24YhkonysasT-MdHhwIDBZlL09cibRU=s64-c-rp-mo-br100",
  },
  {
    name: "Jakira Khan",
    rating: 5,
    review:
      "Good trainer, best experience and intresting, learning new things every day,I should learn more about coding",
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjWa9lR4AW73O9ukQrnsu9qZhP8CjtmT8JFHIdNMP2HwYs9OOHB6-Q=s64-c-rp-mo-br100",
  },
  {
    name: "Zuber Lukde",
    rating: 5,
    review:
      "Very good and detailed teaching from Ms.Vidya. Trainer covers all points and guidelines related to coding. Always an interactive session with good understanding of complex coding concepts. Mam also motivates a lot, which helps in developing interest and gaining more knowledge in medical coding. Overall really good.",
    image:
      "https://lh3.googleusercontent.com/a-/ALV-UjUlBkuyTzbc0yALNMIuUYx8tE6296FbIa0HJD61sWMKrge7iXFu=s64-c-rp-mo-ba2-br100",
  },
  {
    name: "Sai Kumar",
    rating: 5,
    review:
      "Good training institute with well-experienced trainers. The teaching style is very clear and they explain concepts in comfortable languages, which helps in better understanding.",
    image: null, // No image provided, will default to initials
  },
];

/* -------------------- HELPERS -------------------- */

// Helper to capitalize names correctly
const formatName = name =>
  name
    .split(" ")
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

// Helper to get initials (e.g., "Vincent Rathan" -> "VR")
const getInitials = name =>
  formatName(name)
    .split(" ")
    .map(w => w[0])
    .slice(0, 2)
    .join("");

// Color palette for avatars without images
const colors = [
  "bg-blue-50 text-blue-600",
  "bg-indigo-50 text-indigo-600",
  "bg-sky-50 text-sky-600",
];
const getColorFromName = name => colors[name.length % colors.length];

/* -------------------- CARD COMPONENT -------------------- */

const ReviewCard = ({ name, rating, review, image }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false); // State to track broken images

  return (
    <motion.div
      layout
      className={`relative bg-white rounded-2xl p-6 border transition-all duration-300 ease-in-out
        w-[300px] sm:w-[350px] flex-shrink-0 cursor-default group
        ${
          isHovered
            ? "z-50 shadow-xl border-blue-400 h-auto"
            : "h-[240px] shadow-sm border-gray-100 overflow-hidden"
        }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Quote Icon Background Decoration */}
      <FaQuoteLeft className="absolute top-4 right-4 text-gray-100 text-4xl -z-0" />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-4 mb-4">
        {/* AVATAR LOGIC */}
        <div className="h-12 w-12 flex-shrink-0">
          {!imgError && image ? (
            <img
              src={image}
              alt={name}
              // If the Google link is broken, this triggers the fallback to initials
              onError={() => setImgError(true)}
              className="h-full w-full rounded-full object-cover border border-gray-200 shadow-sm"
            />
          ) : (
            <div
              className={`h-full w-full rounded-full flex items-center justify-center text-sm font-bold ring-2 ring-white shadow-sm ${getColorFromName(name)}`}
            >
              {getInitials(name)}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-900 line-clamp-1">{formatName(name)}</h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`h-3 w-3 ${i < rating ? "text-yellow-400" : "text-gray-200"}`}
                />
              ))}
            </div>
            {/* Google G Icon */}
            <div className="bg-white rounded-full p-0.5 ml-1">
              <FaGoogle className="text-gray-400 h-3 w-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Review Text */}
      <motion.div layout className="relative z-10">
        <p
          className={`text-sm text-gray-600 leading-relaxed 
          ${isHovered ? "" : "line-clamp-4"}`}
        >
          {review}
        </p>
      </motion.div>
    </motion.div>
  );
};

/* -------------------- MAIN COMPONENT -------------------- */

const Reviews = () => {
  return (
    <section className="w-full bg-[#EBF5FF] py-16 overflow-hidden font-sans">
      {/* CSS for Marquee Animation */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-container {
          display: flex;
          width: fit-content;
          animation: scroll 40s linear infinite; /* Slower speed for better readability */
        }
        .marquee-container:hover {
          animation-play-state: paused !important;
        }
      `}</style>

      {/* Heading */}
      <div className="text-center mb-12 px-4">
        <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4 border border-blue-200">
          GOOGLE REVIEWS
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          Loved by{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Learners
          </span>
        </h2>

        {/* Google Reviews Link */}
        <a
          href="https://www.google.com/search?client=ms-android-xiaomi-terr1-rso2&hs=6UYU&sca_esv=d866c615fc56355b&biw=384&bih=689&aic=0&q=nomadskills+hyderabad+reviews&uds=ALYpb_m2037b9gFoisPbE-v_iDU9edkxJQMcrTpLgZKX7Sg2P9RNhEmBL2eZfUMLEnKU9-KJ2BTogvoinCy9gRKd9ox4aePqKbzBUfHXdcdR6H7Urc8KVWc4etCa3k_cYIhFHoGKFXjJy4EStgOQbUMS3_jR7Alr-v0Ezb2syUg3O90zdOrLjAspIFS-DLZrmMa3_fL522_3rRpbq2muUuWyTaN8NOUvUjhAKCO6_oca5aDCWLP_ie9qTNt4Nb_ObyOez6EabCOcZhsBB86_FUwJxY5bHtjlfGQdBd5r-bQz6-7CsKoTtZqNJYgNd3KYOeHv2nNKpD3BCeW5cyqvkFjVKVpr6LEyZl1yMp0FrihpyQ7uVtPPz4ULzvo1dBXWA93dg9tITfgu6-oIyNAN01zzUvGTHgj_ADV3wwVNcupZTpBndAGiC9p9OSdNXLQFqR4lY-EBl2-NpxE6ZWg1cYD4PJCFJ4pBTsPif5hT4it8ISioUSnqpZXY-EY1DWdcTAjbgE8Erp&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOesWWHOn8HzDtY-g2vsf2tVs3f_rGFjQbO5mH%E2%80%A6#lrd=0x3bcb91f38c578bd1:0x73216ee01d57e613,1,,,,"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors group"
        >
          See what others are saying
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </a>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative w-full">
        {/* Gradient Fade Edges */}
        <div className="absolute left-0 top-0 h-full w-12 sm:w-32 bg-gradient-to-r from-[#EBF5FF] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-12 sm:w-32 bg-gradient-to-l from-[#EBF5FF] to-transparent z-10 pointer-events-none" />

        {/* Scrolling Container */}
        <div className="marquee-container gap-6 px-4 py-8">
          {/* Triple the array to ensure smooth infinite loop */}
          {[...reviews, ...reviews, ...reviews].map((item, index) => (
            <ReviewCard key={`${item.name}-${index}`} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
