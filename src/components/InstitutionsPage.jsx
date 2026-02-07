import React, { useState, useEffect } from "react";
import { School, GraduationCap, Users, Award, Layers, BookOpen, Briefcase, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { sendEmail } from "../nodeMailerServer";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet";
import PartnerColleges from "./PatenerColleges";

const Institutions = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    institutionName: "",
    designation: "",
    message: "",
  });

  // SEO: Define your domain URL here for Canonical and OG tags
  const siteUrl = "https://www.nomadskills.com"; // Replace with your actual domain
  const pageUrl = `${siteUrl}/institutions`;

  // Disable background scroll when modal is open
  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  const features = [
    { icon: <Users className="w-5 h-5 text-blue-600" aria-hidden="true" />, text: "Offline in-person sessions" },
    { icon: <BookOpen className="w-5 h-5 text-blue-600" aria-hidden="true" />, text: "Live + recorded classes" },
    { icon: <Layers className="w-5 h-5 text-blue-600" aria-hidden="true" />, text: "Hands-on interactive learning" },
    { icon: <Award className="w-5 h-5 text-blue-600" aria-hidden="true" />, text: "Certificates for students" },
    { icon: <Briefcase className="w-5 h-5 text-blue-600" aria-hidden="true" />, text: "Customizable courses" },
    { icon: <GraduationCap className="w-5 h-5 text-blue-600" aria-hidden="true" />, text: "Beyond classroom approach" },
    { icon: <Users className="w-5 h-5 text-blue-600" aria-hidden="true" />, text: "One-on-one mentoring" },
    { icon: <Award className="w-5 h-5 text-blue-600" aria-hidden="true" />, text: "Prizes for top performers" },
    { icon: <Briefcase className="w-5 h-5 text-blue-600" aria-hidden="true" />, text: "Industry collaboration" },
  ];

  // SEO: Structured Data (JSON-LD)
  // This helps Google understand that this page is about Educational Services
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Educational Partnerships",
    "provider": {
      "@type": "EducationalOrganization",
      "name": "Nomadskills",
      "url": siteUrl,
      "logo": `${siteUrl}/logo.png` // Ensure you have a logo URL
    },
    "areaServed": "India",
    "description": "Comprehensive coding bootcamps and technical skill development programs for schools and colleges.",
    "audience": {
      "@type": "Audience",
      "audienceType": "Schools and Colleges"
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { fullName, email, phone, institutionName, designation, message } = formData;
      const result = await sendEmail({
        title: "Institution Partnership Inquiry",
        name: fullName,
        email,
        phone,
        institutionName,
        designation,
        message,
      });

      if (result?.success) {
        setFormData({ fullName: "", email: "", phone: "", institutionName: "", designation: "", message: "" });
        setIsModalOpen(false);
        toast.success("Request sent successfully!");
      } else {
        toast.error("Failed to send email. Please try again later.");
      }
    } catch (error) {
      console.error("Email send error:", error);
      toast.error("Something went wrong! Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        {/* Basic Meta Tags */}
        <title>Institutional Partnerships | Coding Bootcamps for Schools & Colleges | Nomadskills</title>
        <meta name="description" content="Partner with Nomadskills to bring industry-ready coding bootcamps, workshops, and skill development programs to your school or college. Elevate your curriculum today." />
        <meta name="keywords" content="Nomadskills institutions, school coding program, college tech partnerships, educational collaborations, upskilling, computer science curriculum, workshops for students" />
        <link rel="canonical" href={pageUrl} />
        
        {/* Open Graph (Facebook/LinkedIn) */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content="Nomadskills Institutional Partnerships" />
        <meta property="og:description" content="Empower your students with real-world tech skills. Partner with Nomadskills for custom bootcamps and workshops." />
        <meta property="og:image" content={`${siteUrl}/og-institution-image.jpg`} /> {/* Replace with actual image URL */}

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nomadskills Institutional Partnerships" />
        <meta name="twitter:description" content="Empower your students with real-world tech skills." />
        <meta name="twitter:image" content={`${siteUrl}/og-institution-image.jpg`} />

        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      {/* Main Content Wrapper - improved semantics */}
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-20 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Nomadskills @ Schools & Colleges
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive educational packages customized to the needs of your
              institution. Our <strong>Skillcamp Courses</strong> together with{" "}
              <strong>Skillarena Competitions</strong> augment traditional classroom teaching and
              provide an impetus to go beyond.
            </p>
          </header>

          {/* Features Section */}
          <section className="bg-white rounded-2xl shadow-lg p-8 mb-16" aria-labelledby="highlights-heading">
            <h2 id="highlights-heading" className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Layers className="w-6 h-6 text-blue-600" aria-hidden="true" />
              Key Highlights
            </h2>
            {/* Semantic List instead of generic div grid */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 bg-blue-50 rounded-xl p-3 hover:bg-blue-100 transition"
                >
                  {item.icon}
                  <span className="text-gray-800 font-medium">{item.text}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Schools + Colleges Info Section */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
            <article className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <School className="w-6 h-6 text-purple-600" aria-hidden="true" />
                For Schools
              </h2>
              <h3 className="text-gray-700 mb-4 font-semibold text-lg">
                Empower Your Students with Essential, Real-world Skills
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Equip your students with the adaptability and expertise they need to thrive in a
                rapidly changing world. Our customizable skill camps and courses cover in-demand
                skills like coding, communication, design thinking, and more — delivered in an
                engaging, project-based format.
              </p>
            </article>

            <article className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-green-600" aria-hidden="true" />
                For Colleges
              </h2>
              <h3 className="text-gray-700 mb-4 font-semibold text-lg">
                Bridge the Gap: From Theory to Real-World Tech Expertise
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Give your students an edge in the competitive job market with specialized Skill
                Camps and courses created in collaboration with industry experts. We offer flexible
                solutions that integrate seamlessly into your existing curriculum.
              </p>
            </article>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl shadow-xl p-10 text-center">
            <h2 className="text-3xl font-bold mb-4">Partner With Nomadskills</h2>
            <p className="text-lg mb-6 opacity-90">
              Join us in shaping the future as we guide students on a path of skill acquisition that
              goes beyond textbooks, preparing them for success in an ever-evolving world.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              aria-label="Open contact form to collaborate"
            >
              Contact Us to Collaborate
            </button>
          </section>
        </div>

        {/* Partners Component */}
        <section aria-label="Our Partner Colleges" className="mt-16">
          <PartnerColleges />
        </section>

        {/* Modal */}
        {isModalOpen && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-auto my-8 overflow-y-auto max-h-[90vh] animate-fadeIn scrollbar-hide">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 id="modal-title" className="text-2xl font-bold text-gray-900">Contact Us</h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="text-gray-400 hover:text-gray-600 transition"
                    aria-label="Close modal"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { id: "fullName", label: "Full Name *", type: "text", required: true },
                    { id: "email", label: "Email", type: "email" },
                    { id: "phone", label: "Phone *", type: "tel", required: true },
                    { id: "institutionName", label: "Institution Name *", type: "text", required: true },
                    { id: "designation", label: "Designation", type: "text" },
                  ].map((field) => (
                    <div key={field.id}>
                      <label htmlFor={field.id} className="block text-sm font-medium text-gray-700 mb-1">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        id={field.id}
                        name={field.id}
                        required={field.required}
                        value={formData[field.id]}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        placeholder={`Enter your ${field.label.replace(" *", "").toLowerCase()}`}
                      />
                    </div>
                  ))}

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      placeholder="Enter your message"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex justify-center items-center gap-2 bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                      loading ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-700"
                    }`}
                  >
                    {loading ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Sending...
                      </>
                    ) : (
                      "Submit"
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
};

export default Institutions;