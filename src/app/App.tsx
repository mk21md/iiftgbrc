import { useState, useEffect } from "react";
import { Menu, X, FileText, ChevronLeft, ChevronRight, Instagram, Linkedin, Facebook, MessageCircle } from "lucide-react";

// Import conference images
import img1 from "figma:asset/23d41c3f2dba489f29f8cfa5b4d21a3d0de8cc1a.png";
import img2 from "figma:asset/742350c429a30999badfe90dd5144fa81f2f5ee2.png";
import img3 from "figma:asset/e1d7110549cdd04eadb3e01c3349bc3f100976c0.png";
import img4 from "figma:asset/c81386a9eedf0ae970287c0e7a7a2ea723b1cffa.png";
import img5 from "figma:asset/836f1f4757b24ab7ed0ddc732e5caed8f6c97f1e.png";
import img6 from "figma:asset/a9ecf3b430c445bcd2c7570744aabdda4d219cda.png";

// Import IIFT logo
import iiftLogo from "figma:asset/36de009b770ebe6cd76cebdc9ad152119fb3bf72.png";

// Import GBRC logo
import gbrcLogo from "figma:asset/3aa0fbd607337e3d8be0ef884875c3a6bece0432.png";

// Import IIFT campus background images
import iiftBuilding from "figma:asset/aa3a8bef655dc5bf0398b3db491177163a6f57ff.png";
import iiftEntrance from "figma:asset/b29ac36756af09666055293da2edbeec9e678ce8.png";
import iiftCourtyard from "figma:asset/84db24860f5ba88fdb4164c61826b18f2778df9a.png";

// Import team photos
import photoYukta from "figma:asset/563f4326240bf4cca08fcd54770f588666a27d2f.png";
import photoVishal from "figma:asset/2befdbd3afd6db15fc381da97726ae08d26d1740.png";
import photoPalak from "figma:asset/9b84dbae2d15eeb75b35848e582d61a17bb39ac4.png";
import photoPiyalee from "figma:asset/a33f6803efbba97bc2234f4e23778a8ff987b208.png";
import photoSiddhi from "figma:asset/c51aa32005753e5cd12944cdcba66b68f20023b4.png";
import photoSimran from "figma:asset/c0e4471d1d1ebe95e0d353fb8bb5dd4851c3a38d.png";
import photoTuheena from "figma:asset/2efe061323ac38c1975fdfc98bd1ab7f95d06d13.png";
import photoDevanshi from "figma:asset/9ee0857159da1c7d06ebd4db23fdb9ef5381d7e5.png";
import photoGinni from "figma:asset/f04c939b6c237719f088527865931d9b376b78b6.png";
import photoPooja from "figma:asset/7480ad4d7cffc49e5279df99fdc9d31516ca4585.png";
import photoRakesh from "figma:asset/4f7e812bbdbf435f5e62ec5b796f0159bbd1fc61.png";
import scholarGroup from "figma:asset/52c7f3ad3d74748fc97c21a820348dbfd86fd114.png";

import { RouterProvider, Link } from 'react-router';
import { router } from './routes';

// Main HomePage Component
export function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showSplash, setShowSplash] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedTrack, setSelectedTrack] = useState<number | null>(null);

  // Hero images array
  const heroImages = [img1, img2, img3, img4, img5, img6];

  // Hero image data with captions
  const heroImageData = [
    {
      image: img1,
      title: "Pre-Conference Workshop",
      subtitle: "Use of Generative AI in Business and Policy Research",
      speaker: "Prof. Michael Dowling, Associate Editor, International Review of Financial Analysis",
      institution: "Dublin City University, Ireland"
    },
    {
      image: img2,
      title: "Pre-Conference Workshop",
      subtitle: "Experimental Methods in Business Research",
      speaker: "Prof. Shilpa Madan, Associate Editor, Journal of Global Marketing",
      institution: "Singapore Management University, Singapore"
    },
    {
      image: img3,
      title: "Inaugural Address",
      subtitle: "Chief Guest & Guest of Honor",
      speaker: "Prof. Sushil, Editor-in-Chief, Global Journal of Flexible Systems Management",
      institution: "Prof. Ranjay Upadhyaya, Editor-in-Chief, Foreign Trade Review"
    },
    {
      image: img4,
      title: "Keynote Address",
      subtitle: "International Business & Finance",
      speaker: "Prof. Michael Dowling, Associate Editor",
      institution: "International Review of Financial Analysis"
    },
    {
      image: img5,
      title: "Plenary Session",
      subtitle: "Navigating Economic Disruptions: Strategies for Resilience",
      speaker: "Panel Discussion with Leading Academics",
      institution: "Global Business Experts"
    },
    {
      image: img6,
      title: "Valedictory Session",
      subtitle: "Best Paper Awards & Closing Ceremony",
      speaker: "Chief Guest & Guest of Honour",
      institution: "Award Distribution"
    }
  ];

  // Auto-change hero image every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  // Splash screen timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Set favicon dynamically
  useEffect(() => {
    const link: HTMLLinkElement = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.type = 'image/png';
    link.rel = 'icon';
    link.href = gbrcLogo;
    document.getElementsByTagName('head')[0].appendChild(link);
    
    // Update page title
    document.title = 'GBRC 2026 - Global Business Research Conference | IIFT Delhi';
  }, []);



  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const handlePaperSubmission = () => {
    window.location.href = "https://www.gbrc.online";
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? heroImages.length - 1 : prevIndex - 1
    );
  };

  const navigationItems = [
    { id: "home", label: "HOME" },
    { id: "about", label: "ABOUT THE CONFERENCE" },
    { id: "highlights", label: "KEY HIGHLIGHTS" },
    { id: "tracks", label: "CONFERENCE TRACKS" },
    { id: "dates", label: "IMPORTANT DATES" },
    { id: "submission", label: "PAPER SUBMISSION GUIDELINES" },
    { id: "publication", label: "PUBLICATION OPPORTUNITIES" },
    { id: "registration", label: "REGISTRATION" },
    { id: "team", label: "CONFERENCE TEAM" },
    { id: "contact", label: "CONTACT US" },
    { id: "sponsorship", label: "SPONSORSHIP", isLink: true },
  ];

  // Conference Tracks Data
  const trackDetails = [
    {
      num: 1,
      title: "Finance",
      subthemes: [
        "Alternative and Responsible Investment",
        "Behavioural Finance and investor psychology",
        "Managerial Finance",
        "Financial Instruments, Institutions & Regulation",
        "Capital markets",
        "Fintech and financial innovation",
        "Corporate finance and capital structures",
        "Sustainable finance and ESG investing",
        "International finance and exchange rate dynamics"
      ]
    },
    {
      num: 2,
      title: "Marketing",
      subthemes: [
        "Marketing Innovation in Emerging and Developing Economies",
        "Marketing Communications and strategy",
        "Experiential Marketing and Immersive Brand Engagement",
        "Social Media Strategy and Content Marketing",
        "Sustainable Branding and Green Consumerism",
        "Luxury, Lifestyle, and Aspirational Branding",
        "Consumer behaviour in a globalized world",
        "Marketing analytics, AI & technology",
        "Ethics and Responsible Marketing Practices"
      ]
    },
    {
      num: 3,
      title: "General Strategy and Management",
      subthemes: [
        "Organisation and management theory & practice",
        "Organisational behaviour",
        "Human resource management",
        "HRM analytics; strategies and practices",
        "Technology adoption in organisations and gender",
        "Corporate strategy and diversification",
        "Business model innovation and strategic transformation",
        "Cross-cultural management and international negotiations",
        "International HRM, CSR, Business Ethics, Global leadership"
      ]
    },
    {
      num: 4,
      title: "Global Trade",
      subthemes: [
        "International trade and geopolitical dynamics",
        "Sanctions, export control and national security",
        "Trade wars and tariff shocks",
        "Green trade policy",
        "FTAs and developing economies",
        "Digitalisation in Global Trade and SMEs",
        "Emerging market dynamics",
        "Strategic responses to national volatilities"
      ]
    },
    {
      num: 5,
      title: "Operations and Supply Chain Management",
      subthemes: [
        "Supply Chain Analytics & Decision Intelligence",
        "Global Supply Chains and Emerging Markets",
        "Digital Transformation and AI-driven operations",
        "Supply Chain Resilience and Risk Management",
        "Sustainable and Green Supply Chain",
        "Logistics, Transportation and Distribution",
        "Innovation, Agility and Flexibility"
      ]
    },
    {
      num: 6,
      title: "Information Technology",
      subthemes: [
        "Digital Transformation Strategies",
        "Managing Digital Disruption",
        "Technology Adoption and Organisational Change",
        "Artificial Intelligence for Management Applications",
        "Innovation and Knowledge Management",
        "IT Solutions for Sustainable Business",
        "Cybersecurity and Ethical Challenges of AI"
      ]
    },
    {
      num: 7,
      title: "Public Policy and Governance",
      subthemes: [
        "Corporate Governance and ethical leadership",
        "Sustainable Development Goals and Responsible Business",
        "Social Justice and Inclusive Governance",
        "Economic and Fiscal Governance",
        "Corporate Social Responsibility",
        "Innovation and Policy",
        "Social entrepreneurship"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Animated Splash Screen */}
      {showSplash && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-[#0a1e7d] via-[#1a3e9d] to-orange-500 animate-fadeIn">
          <div className="text-center animate-scaleIn">
            <div className="relative mb-8">
              <div className="w-32 h-32 mx-auto bg-white rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                <span className="text-[#0a1e7d] font-bold text-3xl">
                  GBRC
                </span>
              </div>
              <div className="absolute inset-0 w-32 h-32 mx-auto border-4 border-orange-400 rounded-full animate-ping opacity-75"></div>
            </div>

            <div className="space-y-4 animate-slideUp">
              <h1 className="text-5xl lg:text-7xl font-bold text-white drop-shadow-lg">
                GBRC 2026
              </h1>
              <div className="flex items-center justify-center gap-3">
                <div className="h-1 w-12 bg-orange-400 rounded animate-expandWidth"></div>
                <p className="text-xl lg:text-2xl text-orange-300 font-semibold">
                  Global Business Research Conference
                </p>
                <div className="h-1 w-12 bg-orange-400 rounded animate-expandWidth"></div>
              </div>
              <p
                className="text-white text-lg italic animate-fadeIn"
                style={{ animationDelay: "0.3s" }}
              >
                Managing Business Amidst Worldwide Turbulence
              </p>
            </div>

            <div className="flex justify-center gap-2 mt-8">
              <div
                className="w-3 h-3 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "0s" }}
              ></div>
              <div
                className="w-3 h-3 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
              <div
                className="w-3 h-3 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "0.4s" }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar Navigation */}
      <aside className="hidden lg:block fixed left-0 top-0 h-full w-64 bg-[#0a1e7d] text-white overflow-y-auto z-40">
        <nav className="py-8">
          {navigationItems.map((item) => (
            item.isLink ? (
              <Link
                key={item.id}
                to="/sponsorship"
                className="block w-full text-left px-6 py-3 text-sm font-bold hover:bg-[#1a2e8d] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-6 py-3 text-sm font-bold hover:bg-[#1a2e8d] transition-colors ${
                  activeSection === item.id
                    ? "bg-[#1a2e8d] border-l-4 border-orange-500"
                    : ""
                }`}
              >
                {item.label}
              </button>
            )
          ))}
        </nav>
      </aside>

      {/* Mobile Navigation Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-[#0a1e7d] text-white p-2 rounded-md"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-[#0a1e7d] text-white z-40 overflow-y-auto">
          <nav className="pt-20 pb-8">
            {navigationItems.map((item) => (
              item.isLink ? (
                <Link
                  key={item.id}
                  to="/sponsorship"
                  className="block w-full text-left px-6 py-3 text-sm font-bold hover:bg-[#1a2e8d] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-6 py-3 text-sm font-bold hover:bg-[#1a2e8d] transition-colors ${
                    activeSection === item.id
                      ? "bg-[#1a2e8d] border-l-4 border-orange-500"
                      : ""
                  }`}
                >
                  {item.label}
                </button>
              )
            ))}
          </nav>
        </div>
      )}

      {/* Floating Action Button - Submit Paper */}
      <button
        onClick={handlePaperSubmission}
        className="fixed bottom-8 right-8 bg-orange-500 hover:bg-orange-600 text-white font-bold p-4 rounded-full shadow-2xl z-50 flex items-center gap-2 group transition-all hover:scale-105"
        title="Submit Your Paper"
      >
        <FileText size={24} />
        <span className="hidden group-hover:inline-block whitespace-nowrap">
          Submit Paper
        </span>
      </button>

      {/* Main Content */}
      <main className="lg:ml-64">
        {/* Hero Section with Image Carousel */}
        <section
          id="home"
          className="relative min-h-screen bg-gradient-to-br from-[#0a1e7d] to-[#1a3e9d]"
        >
          {/* Header with Logos - Enhanced Attractive Design */}
          <div className="relative z-10 px-3 sm:px-4 pt-4 sm:pt-6 md:pt-8 lg:px-12 lg:pt-10">
            <div className="max-w-7xl mx-auto">
              <div className="relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6 md:mb-8 bg-gradient-to-r from-white via-blue-50 to-orange-50 p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl shadow-2xl border-2 border-orange-400">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-300/20 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-300/20 to-transparent rounded-full blur-3xl"></div>
                
                <div className="flex items-center gap-3 sm:gap-4 md:gap-6 flex-wrap justify-center sm:justify-start relative z-10">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-blue-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                    <img 
                      src={iiftLogo} 
                      alt="IIFT Logo" 
                      className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain flex-shrink-0 transform group-hover:scale-105 transition-transform"
                    />
                  </div>
                  
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-orange-400 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                    <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-white rounded-full flex items-center justify-center p-0.5 shadow-lg">
                      <img 
                        src={gbrcLogo} 
                        alt="GBRC 2026 Logo" 
                        className="w-full h-full object-contain transform group-hover:scale-105 transition-transform"
                      />
                    </div>
                  </div>
                  
                  <div className="text-[#0a1e7d] font-bold text-xs sm:text-sm md:text-base lg:text-lg text-center sm:text-left leading-tight max-w-xs">
                    <div className="bg-gradient-to-r from-[#0a1e7d] to-blue-600 bg-clip-text text-transparent">
                      Indian Institute of Foreign Trade, Delhi
                    </div>
                    <div className="text-orange-600 text-[10px] sm:text-xs md:text-sm mt-1">
                      Global Business Research Conference 2026
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 sm:gap-3 md:gap-4 relative z-10">
                  <div className="px-3 py-2 sm:px-4 sm:py-2 md:px-5 md:py-2.5 bg-gradient-to-r from-blue-600 via-blue-500 to-green-500 text-white font-bold text-[10px] sm:text-xs md:text-sm rounded-lg shadow-lg transform hover:scale-105 transition-transform">
                    NAAC
                  </div>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base md:text-lg lg:text-xl flex-shrink-0 shadow-lg transform hover:scale-105 transition-transform">
                    A+
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image Carousel - CENTERED */}
          <div className="relative z-10 px-3 sm:px-4 lg:px-12 mb-4 sm:mb-6 md:mb-8">
            <div className="max-w-7xl mx-auto">
              <div className="relative w-full h-[320px] xs:h-[360px] sm:h-[420px] md:h-[480px] lg:h-[480px] xl:h-[550px] 2xl:h-[600px] overflow-hidden rounded-lg shadow-2xl">
                {heroImageData.map((item, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      index === currentImageIndex ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain sm:object-cover object-center bg-gradient-to-br from-[#0a1e7d] to-[#1a3e9d]"
                    />
                  </div>
                ))}

                {/* Carousel Controls */}
                <button
                  onClick={prevImage}
                  className="absolute left-1 sm:left-2 md:left-4 lg:left-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1.5 sm:p-2 md:p-3 rounded-full transition-all z-30"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-1 sm:right-2 md:right-4 lg:right-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1.5 sm:p-2 md:p-3 rounded-full transition-all z-30"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
                </button>

                {/* Carousel Indicators */}
                <div className="absolute bottom-2 sm:bottom-2.5 md:bottom-3 lg:bottom-4 left-1/2 -translate-x-1/2 flex gap-1 sm:gap-1.5 md:gap-2 z-30">
                  {heroImageData.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`h-1.5 sm:h-2 md:h-2.5 lg:h-3 rounded-full transition-all ${
                        index === currentImageIndex
                          ? "bg-orange-500 w-5 sm:w-6 md:w-8 lg:w-10"
                          : "bg-white/50 hover:bg-white/80 w-1.5 sm:w-2 md:w-2.5 lg:w-3"
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Hero Content */}
          <div className="relative z-10 px-4 py-6 sm:py-8 md:py-10 lg:px-12 lg:py-12">
            <div className="text-white max-w-7xl mx-auto">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 text-center lg:text-left">
                Global Business Research Conference
                <span className="block text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl mt-2">
                  (GBRC 2026)
                </span>
              </h1>

              <div className="mt-8 sm:mt-10 md:mt-12 mb-8 sm:mb-10 md:mb-12">
                <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 text-center lg:text-left">
                  Conference Theme
                </h2>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl italic mb-3 sm:mb-4 text-center lg:text-left">
                  "Managing Business Amidst Worldwide Turbulence"
                </p>
                <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-orange-400 mb-6 sm:mb-8 text-center lg:text-left">
                  6th - 8th May, 2026
                </p>

                {/* Call to Action Buttons */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start">
                  <button
                    onClick={handlePaperSubmission}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                    Submit Your Paper
                  </button>
                  <button
                    onClick={handlePaperSubmission}
                    className="bg-white hover:bg-gray-100 text-[#0a1e7d] font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-lg transition-colors shadow-lg text-sm sm:text-base"
                  >
                    Register Now
                  </button>
                  <Link
                    to="/sponsorship"
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-lg transition-colors shadow-lg text-sm sm:text-base flex items-center justify-center gap-2"
                  >
                    Sponsorship
                  </Link>
                </div>
              </div>

              {/* Partners Section */}
              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mt-12 sm:mt-16">
                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-orange-400 mb-3 sm:mb-4 text-center lg:text-left">
                    Knowledge Partners
                  </h3>
                  <div className="bg-white/10 rounded-lg p-4 sm:p-6 backdrop-blur-sm">
                    <p className="text-white text-center text-sm sm:text-base">TBA</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-orange-400 mb-3 sm:mb-4 text-center lg:text-left">
                    Academic Partner
                  </h3>
                  <div className="bg-white/10 rounded-lg p-4 sm:p-6 backdrop-blur-sm">
                    <p className="text-white text-center text-sm sm:text-base">TBA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About the Conference */}
        <section id="about" className="relative py-16 px-4 lg:px-12 bg-gray-100 overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src={iiftBuilding} 
              alt="IIFT Building" 
              className="w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-gray-100/90 via-gray-100/95 to-gray-100/90"></div>
          </div>
          
          <div className="max-w-6xl mx-auto relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-8 text-center">
              ABOUT THE CONFERENCE
            </h2>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <p className="text-gray-700 leading-relaxed text-justify hyphens-auto mb-4">
                The IIFT Global Business Research Conference (GBRC) 2026 is a pioneering event designed to provide a platform for faculty members, doctoral scholars, industry practitioners, and policy institutions to present their research in international business, including trade, finance, economics, marketing, and other allied areas.
              </p>
              <p className="text-gray-700 leading-relaxed text-justify hyphens-auto mb-4">
                This three-day event provides an opportunity to discuss cutting-edge research addressing global business issues, trends, and challenges.
              </p>
              <p className="text-gray-700 leading-relaxed text-justify hyphens-auto">
                The conference is centred around the theme "Managing Business Amidst Worldwide Turbulence", emphasising risk management, innovation, adaptation, and resilience in the face of global uncertainties.
              </p>
            </div>
          </div>
        </section>

        {/* Key Highlights */}
        <section id="highlights" className="py-16 px-4 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-8 text-center">
              KEY HIGHLIGHTS
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Pre-conference Workshops",
                "Doctoral Colloquium",
                "Poster Presentations",
                "Meet the Editor Session",
                "Discipline Specific Tracks",
                "Panel Discussions",
                "Best Paper Award in each Track*",
                "Best Overall Paper Award*",
                "Best Colloquium Paper Award*",
                "Best Poster Paper Award*",
                "Publication Opportunities",
                "Gala Networking Dinner",
              ].map((highlight, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#0a1e7d] to-[#1a3e9d] p-6 rounded-lg shadow-lg text-white"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="font-bold">{highlight}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-sm text-gray-600 text-center mt-6 italic">
              *Only full length paper will be considered.
            </p>
          </div>
        </section>

        {/* Call for Papers */}
        <section className="py-16 px-4 lg:px-12 bg-gray-100">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-8 text-center">
              CALL FOR PAPERS
            </h2>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <p className="text-gray-700 leading-relaxed mb-6 text-justify hyphens-auto">
                The Conference is open to:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 font-bold">•</span>
                  <span className="text-justify hyphens-auto">
                    Faculty members from academic and research institutions.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 font-bold">•</span>
                  <span className="text-justify hyphens-auto">
                    Industry practitioners.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 font-bold">•</span>
                  <span className="text-justify hyphens-auto">
                    Research Scholars.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500 mt-6">
              <h3 className="text-lg font-bold text-[#0a1e7d] mb-4">
                Note:
              </h3>
              <p className="text-gray-700 text-justify hyphens-auto leading-relaxed">
                Doctoral Colloquium is open only to scholars who are in
                advanced stages of their Ph.D. Poster presentation is only
                open for students who have pursued masters in management or
                allied areas.
              </p>
            </div>
          </div>
        </section>

        {/* Conference Tracks */}
        <section id="tracks" className="py-16 px-4 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-8 text-center">
              CONFERENCE TRACKS
            </h2>

            <p className="text-center text-gray-600 mb-8 italic">
              Click on any track to view detailed subthemes
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {trackDetails.map((track) => (
                <button
                  key={track.num}
                  onClick={() => setSelectedTrack(track.num)}
                  className="bg-white border-2 border-orange-400 p-6 rounded-lg shadow-[0_8px_0_0_rgb(251,146,60)] hover:shadow-[0_4px_0_0_rgb(251,146,60)] hover:translate-y-1 active:shadow-[0_0px_0_0_rgb(251,146,60)] active:translate-y-2 hover:bg-orange-50 transform transition-all duration-150 cursor-pointer"
                >
                  <h3 className="text-xl font-bold text-[#0a1e7d] mb-4 text-center">
                    TRACK {track.num}
                  </h3>
                  <h4 className="font-bold text-gray-800 text-center mb-3">
                    {track.title}
                  </h4>
                  <p className="text-sm text-gray-700 text-center">
                    Click to view details →
                  </p>
                </button>
              ))}
            </div>

            <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 p-8 rounded-lg shadow-lg border-2 border-orange-400">
              <p className="text-gray-700 leading-relaxed font-bold">
                NOTE: The conference invites original research contributions
                in the field of Global Business and other allied areas
                matching with the theme of the Conference.
              </p>
            </div>
          </div>
        </section>

        {/* Track Details Modal */}
        {selectedTrack && (
          <div 
            className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4"
            onClick={() => setSelectedTrack(null)}
          >
            <div 
              className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {trackDetails.map((track) => 
                track.num === selectedTrack ? (
                  <div key={track.num} className="p-8">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl lg:text-3xl font-bold text-[#0a1e7d] mb-2">
                          TRACK {track.num}
                        </h3>
                        <h4 className="text-xl font-bold text-orange-500">
                          {track.title}
                        </h4>
                      </div>
                      <button
                        onClick={() => setSelectedTrack(null)}
                        className="text-gray-500 hover:text-gray-700 text-3xl font-bold"
                      >
                        ×
                      </button>
                    </div>

                    {/* Subthemes */}
                    <div className="space-y-4">
                      <h5 className="text-lg font-bold text-[#0a1e7d] mb-4">
                        Subthemes:
                      </h5>
                      <ul className="space-y-3">
                        {track.subthemes.map((subtheme, index) => (
                          <li 
                            key={index}
                            className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg hover:bg-orange-50 transition-colors"
                          >
                            <span className="text-orange-500 font-bold text-lg">•</span>
                            <span className="text-gray-700 leading-relaxed">
                              {subtheme}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Close Button */}
                    <div className="mt-8 text-center">
                      <button
                        onClick={() => setSelectedTrack(null)}
                        className="bg-[#0a1e7d] hover:bg-[#1a2e8d] text-white font-bold py-3 px-8 rounded-lg transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                ) : null
              )}
            </div>
          </div>
        )}

        {/* Important Dates */}
        <section id="dates" className="py-16 px-4 lg:px-12 bg-gray-100">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-8 text-center">
              IMPORTANT DATES
            </h2>
            <div className="bg-white border-2 border-[#0a1e7d] rounded-lg overflow-hidden shadow-lg">
              <table className="w-full">
                <thead className="bg-[#0a1e7d] text-white">
                  <tr>
                    <th className="py-4 px-6 text-left font-bold">Event</th>
                    <th className="py-4 px-6 text-left font-bold">Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="py-4 px-6">Paper Submission Opens</td>
                    <td className="py-4 px-6 font-bold">18th February, 2026</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="py-4 px-6">Paper Submission Closes</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold">5th April, 2026</span>
                        <span className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md animate-pulse">
                          EXTENDED
                        </span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-4 px-6">Acceptance Notification</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold">15th April, 2026</span>
                        <span className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md animate-pulse">
                          EXTENDED
                        </span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="py-4 px-6">Early bird Registration Deadline</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold">25th April, 2026</span>
                        <span className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md animate-pulse">
                          EXTENDED
                        </span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-4 px-6">Registration Closes</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold">30th April, 2026</span>
                        <span className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md animate-pulse">
                          EXTENDED
                        </span>
                      </div>
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="py-4 px-6">Notification of Schedule</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold">4th May, 2026</span>
                        <span className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md animate-pulse">
                          EXTENDED
                        </span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="bg-orange-50 border-t-2 border-orange-200 p-4">
                <p className="text-gray-700 text-sm italic text-center">
                  * All shortlisted papers will undergo a formal peer review process.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Paper Submission Guidelines */}
        <section id="submission" className="py-16 px-4 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-8 text-center">
              PAPER SUBMISSION GUIDELINES
            </h2>

            {/* Full Paper Guidelines */}
            <div className="bg-white p-8 rounded-lg shadow-lg border-2 border-[#0a1e7d] mb-8">
              <h3 className="text-2xl font-bold text-[#0a1e7d] mb-6 text-center">
                PAPER SUBMISSION GUIDELINES
              </h3>
              <ol className="space-y-3 text-gray-700">
                {[
                  "Paper should be no longer than 8,000-9,000 words, inclusive of abstract, references, notes, tables and figures.",
                  "Abstract of 150-250 words and 3-5 keywords must be provided with the article.",
                  "Use the international number system for tables and figure spacing.",
                  "Use British spellings instead of American spellings.",
                  "Use the international number system (thousands and millions) instead of lakhs and crores.",
                  "Plagiarism in any form constitutes a serious violation of the most basic principles of scholarly writing and cannot be tolerated.",
                  "Article should include in-text citations to other publications and an end-of-text reference list as per APA referencing style. All the references should be carefully cross-checked, complete, accurate and consistent."
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-orange-500 font-bold">{index + 1})</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Extended Abstract Guidelines */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg shadow-lg border-2 border-blue-400 mb-8">
              <h3 className="text-2xl font-bold text-[#0a1e7d] mb-6 text-center">
                EXTENDED ABSTRACT SUBMISSION GUIDELINES
              </h3>
              <ol className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">1)</span>
                  <span>The maximum word limit is 2,500 words (inclusive of abstract, tables, references, and figures).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">2)</span>
                  <span>The extended abstract should provide a clear outline of the proposed paper and its academic, empirical, and/or policy contribution.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">3)</span>
                  <div>
                    <span className="block mb-2">The extended abstract should be well-structured and include:</span>
                    <ul className="ml-4 space-y-1">
                      <li>• Introduction (context, aims, and objectives)</li>
                      <li>• Methodology (approach, data, and tools used)</li>
                      <li>• Findings/Expected Contribution (key insights, results, or discussions)</li>
                      <li>• Policy/Practical Implications/Recommendations (where relevant)</li>
                    </ul>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">4)</span>
                  <span>Use Times New Roman 12pt, double spacing.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">5)</span>
                  <span>All references in APA citation style and APA format.</span>
                </li>
              </ol>
            </div>

            {/* Doctoral Colloquium Guidelines */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-lg shadow-lg border-2 border-purple-400 mb-8">
              <h3 className="text-2xl font-bold text-[#0a1e7d] mb-6 text-center">
                COLLOQUIUM GUIDELINES
              </h3>
              <ol className="space-y-3 text-gray-700">
                {[
                  "Paper should be no longer than 20 pages, inclusive of abstract, references, tables, and figures.",
                  "Abstract of 150-200 words with a maximum of 5 keywords.",
                  "Use Times New Roman font 12 pt. and double spacing.",
                  "Use British spellings instead of American ones.",
                  "Clearly state how far your work advances theory, policy, or practice.",
                  "Use APA style for in-text citations and references.",
                  "Plagiarism in any form constitutes a serious violation of the most basic principles of scholarly writing and cannot be tolerated."
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-purple-600 font-bold">{index + 1})</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Poster Presentation Guidelines */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-lg shadow-lg border-2 border-green-400 mb-8">
              <h3 className="text-2xl font-bold text-[#0a1e7d] mb-6 text-center">
                POSTER PRESENTATION GUIDELINES
              </h3>
              <ol className="space-y-3 text-gray-700">
                {[
                  "An extended abstract of 800-1000 words.",
                  "It should consist of title, research problem, brief literature context, methodology, and key findings.",
                  "Use Times New Roman 12 pt, 1.5 spacing",
                  "Follow APA style for in-text citations and references.",
                  "Plagiarism in any form constitutes a serious violation of the most basic principles of scholarly writing and cannot be tolerated.",
                  "Poster making guidelines will be sent with acceptance notification."
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">{index + 1})</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 text-center">
              <button
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg transition-colors shadow-lg flex items-center gap-2 mx-auto"
                onClick={handlePaperSubmission}
              >
                <FileText size={20} />
                Submit Your Paper
              </button>
            </div>
          </div>
        </section>

        {/* Publication Opportunities */}
        <section
          id="publication"
          className="py-16 px-4 lg:px-12 bg-gray-100"
        >
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-8 text-center">
              PAPER PUBLICATION OPPORTUNITIES
            </h2>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <p className="text-gray-700 leading-relaxed mb-6 text-center">
                Selected research papers may be considered for publication as
                per peer review process of journals.
              </p>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border-2 border-orange-400">
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 font-bold">•</span>
                    <span>
                      <strong>IIFT International Business and Management Review Journal</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 font-bold">•</span>
                    <span>
                      <strong>SCOPUS WTO</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 font-bold">•</span>
                    <span>
                      <strong>More to follow...</strong>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Registration */}
        <section id="registration" className="relative py-16 px-4 lg:px-12 bg-white overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src={iiftEntrance} 
              alt="IIFT Entrance" 
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/98 to-white/95"></div>
          </div>
          
          <div className="max-w-5xl mx-auto relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-4 text-center">
              REGISTRATION FEE
            </h2>
            <p className="text-center text-gray-600 mb-8 italic">
              *Fees does not include accommodation
            </p>
            <div className="bg-white border-2 border-[#0a1e7d] rounded-lg overflow-hidden shadow-lg mb-8">
              <table className="w-full">
                <thead className="bg-[#0a1e7d] text-white">
                  <tr>
                    <th className="py-4 px-6 text-left font-bold">Category</th>
                    <th className="py-4 px-6 text-left font-bold">Early Bird Fees</th>
                    <th className="py-4 px-6 text-left font-bold">Regular Fees</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { category: "Faculty",                    earlyBird: "Rs 7000/- + 18% GST",   regular: "Rs 8400/- + 18% GST"   },
                    { category: "Industry",                   earlyBird: "Rs 10,000/- + 18% GST", regular: "Rs 12,000/- + 18% GST" },
                    { category: "Research Scholar*",          earlyBird: "Rs 5000/- + 18% GST",   regular: "Rs 6,000/- + 18% GST"  },
                    { category: "International Participants", earlyBird: "$150/- + 18% GST",       regular: "$180/- + 18% GST"      },
                    { category: "Poster Presentation",        earlyBird: "Rs 1500/- + 18% GST",   regular: "Rs 1800/- + 18% GST"   },
                    { category: "Attendees",                  earlyBird: "Rs 3000/- + 18% GST",   regular: "Rs 3600/- + 18% GST"   },
                  ].map((row, index) => (
                    <tr
                      key={index}
                      className={
                        index % 2 === 0
                          ? "border-b border-gray-200"
                          : "border-b border-gray-200 bg-gray-50"
                      }
                    >
                      <td className="py-4 px-6 font-bold">{row.category}</td>
                      <td className="py-4 px-6 font-bold text-orange-600">{row.earlyBird}</td>
                      <td className="py-4 px-6 font-bold text-[#0a1e7d]">{row.regular}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border-2 border-orange-400 mb-8">
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-4">
                Registration fee Includes:
              </h3>
              <ul className="space-y-3 text-gray-700">
                {[
                  "Registration Kit",
                  "Lunch, High-Tea, 1 Gala Dinner",
                  "Certificate of Presentation/Attendance",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-orange-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500 mb-8">
              <h3 className="text-lg font-bold text-[#0a1e7d] mb-4">
                Note:
              </h3>
              <ul className="space-y-3 text-gray-700 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>
                    IIFT Delhi does not provide accommodation however we can
                    provide details of hotels and accommodation to the
                    participants. The participants need to make their own
                    travel and accommodation arrangements.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>
                    In case of two/multiple authorship, each presenting
                    author is required to register separately.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>
                    No refunds/cancellations shall be initiated post
                    registration in any case.
                  </span>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <button 
                onClick={handlePaperSubmission}
                className="bg-[#0a1e7d] hover:bg-[#1a2e8d] text-white font-bold py-4 px-10 rounded-lg transition-colors shadow-lg text-lg"
              >
                Register Now
              </button>
            </div>
          </div>
        </section>

        {/* Conference Team */}
        <section id="team" className="py-16 px-4 lg:px-12 bg-gray-100">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-12 text-center">
              CONFERENCE TEAM
            </h2>

            {/* Chief Patron with photo */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-6 text-center uppercase tracking-wide">
                Chief Patron
              </h3>
              <div className="flex justify-center">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden w-52 flex-shrink-0 text-center">
                  <div className="w-full h-56 overflow-hidden">
                    <img
                      src={photoRakesh}
                      alt="Prof. Rakesh Mohan Joshi"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-[#0a1e7d] text-sm">Prof. Rakesh Mohan Joshi</p>
                    <p className="text-xs text-orange-500 mt-1">Vice Chancellor</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Conference Chair with photo */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-6 text-center uppercase tracking-wide">
                Conference Chair
              </h3>
              <div className="flex justify-center">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden w-52 flex-shrink-0 text-center">
                  <div className="w-full h-56 overflow-hidden">
                    <img
                      src={photoPooja}
                      alt="Prof. Pooja Lakhanpal"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-[#0a1e7d] text-sm">Prof. Pooja Lakhanpal</p>
                    <p className="text-xs text-orange-500 mt-1">Conference Chair</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Convenors with photos */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-6 text-center uppercase tracking-wide">
                Convenors
              </h3>
              <div className="flex flex-wrap justify-center gap-8">
                {/* Dr. Tuheena Mukherjee */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden w-52 flex-shrink-0 text-center">
                  <div className="w-full h-56 overflow-hidden">
                    <img
                      src={photoTuheena}
                      alt="Dr. Tuheena Mukherjee"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-[#0a1e7d] text-sm">Dr. Tuheena Mukherjee</p>
                    <p className="text-xs text-orange-500 mt-1">Convenor</p>
                  </div>
                </div>
                {/* Dr. Ginni Chawla */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden w-52 flex-shrink-0 text-center">
                  <div className="w-full h-56 overflow-hidden">
                    <img
                      src={photoGinni}
                      alt="Dr. Ginni Chawla"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-[#0a1e7d] text-sm">Dr. Ginni Chawla</p>
                    <p className="text-xs text-orange-500 mt-1">Convenor</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scholar Team */}
            <div>
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-8 text-center uppercase tracking-wide">
                Scholar Team
              </h3>

              {/* Row 1 - 3 scholars */}
              <div className="flex flex-wrap justify-center gap-8 mb-10">
                {[
                  { name: "Siddhi Sisodia", photo: photoSiddhi },
                  { name: "Yukta Anand", photo: photoYukta },
                  { name: "Devanshi Mehra", photo: photoDevanshi },
                ].map((scholar, index) => (
                  <div key={index} className="flex flex-col items-center gap-3 w-36">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#0a1e7d] shadow-lg flex-shrink-0">
                      {scholar.photo ? (
                        <img
                          src={scholar.photo}
                          alt={scholar.name}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#0a1e7d] to-[#1a3e9d] flex items-center justify-center">
                          <span className="text-white font-bold text-2xl">
                            {scholar.name.split(" ").map(n => n[0]).join("")}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="font-bold text-[#0a1e7d] text-sm text-center leading-snug">{scholar.name}</p>
                  </div>
                ))}
              </div>

              {/* Row 2 - 4 scholars */}
              <div className="flex flex-wrap justify-center gap-8">
                {[
                  { name: "Simran Rathi", photo: photoSimran },
                  { name: "Piyalee Bhattacharya", photo: photoPiyalee },
                  { name: "Vishal Anand", photo: photoVishal },
                  { name: "Palak Yadav", photo: photoPalak },
                ].map((scholar, index) => (
                  <div key={index} className="flex flex-col items-center gap-3 w-36">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#0a1e7d] shadow-lg flex-shrink-0">
                      {scholar.photo ? (
                        <img
                          src={scholar.photo}
                          alt={scholar.name}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center">
                          <span className="text-white font-bold text-2xl">
                            {scholar.name.split(" ").map(n => n[0]).join("")}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="font-bold text-[#0a1e7d] text-sm text-center leading-snug">{scholar.name}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Social Media Feed */}
        <section className="py-16 px-4 lg:px-12 bg-gradient-to-br from-blue-50 to-orange-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-8 text-center">
              STAY CONNECTED
            </h2>
            <p className="text-center text-gray-700 mb-8">
              Follow us for the latest updates, announcements, and highlights from GBRC 2026
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Facebook Embed */}
              <div className="bg-white rounded-lg shadow-lg p-4">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b">
                  <Facebook className="text-[#1877f2]" size={24} />
                  <h3 className="text-xl font-bold text-gray-800">Facebook</h3>
                </div>
                <div className="aspect-video bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                  <iframe
                    src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1GmtNZLbWS%2F&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
                    width="100%"
                    height="600"
                    style={{ border: 'none', overflow: 'hidden' }}
                    scrolling="no"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    className="w-full"
                  ></iframe>
                </div>
                <a
                  href="https://www.facebook.com/share/1GmtNZLbWS/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block text-center px-4 py-2 bg-[#1877f2] text-white rounded hover:bg-[#0e5fc7] transition-colors"
                >
                  View on Facebook
                </a>
              </div>

              {/* X (Twitter) Embed */}
              <div className="bg-white rounded-lg shadow-lg p-4">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <h3 className="text-xl font-bold text-gray-800">X (Twitter)</h3>
                </div>
                <div className="aspect-video bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                  <a
                    className="twitter-timeline"
                    data-height="600"
                    data-theme="light"
                    href="https://twitter.com/iift_official?ref_src=twsrc%5Etfw"
                  >
                    <div className="p-8 text-center text-gray-500">
                      <p className="mb-4">Loading posts from @iift_official...</p>
                      <p className="text-sm">Follow us on X for real-time updates!</p>
                    </div>
                  </a>
                </div>
                <a
                  href="https://x.com/iift_official?s=20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block text-center px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors"
                >
                  View on X (Twitter)
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us */}
        <section id="contact" className="relative py-16 px-4 lg:px-12 bg-white overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src={iiftCourtyard} 
              alt="IIFT Courtyard" 
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/98 to-white/95"></div>
          </div>
          
          <div className="max-w-4xl mx-auto relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a1e7d] mb-8 text-center">
              CONTACT US
            </h2>
            <div className="bg-white p-8 rounded-lg shadow-lg border-2 border-[#0a1e7d]">
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-4">
                Research Division
              </h3>
              <div className="space-y-3 text-gray-700">
                <p className="font-bold">
                  Indian Institute of Foreign Trade (IIFT)
                </p>
                <p>New Delhi, India</p>
                <p>IIFT Bhawan, B-21,</p>
                <p>Qutab Institutional Area,</p>
                <p>New Delhi - 110016</p>

                <div className="pt-4 space-y-2">
                  <p>
                    <span className="font-bold">Tel:</span> 011 39147226
                  </p>
                  <p>
                    <span className="font-bold">Mobile:</span>{" "}
                    +91-9818374009, 8126186152
                  </p>
                  <p>
                    <span className="font-bold">Email:</span> gbrc@iift.edu
                  </p>
                </div>

                <div className="pt-6">
                  <p className="font-bold mb-3">Follow us on:</p>
                  <div className="flex flex-wrap gap-3">
                    <a 
                      href="https://www.instagram.com/gbrc_2026?igsh=bHR2MWFpOGtoeTZh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded hover:from-purple-600 hover:to-pink-600 cursor-pointer transition-all flex items-center gap-2"
                    >
                      <Instagram size={20} />
                      Instagram
                    </a>
                    <a 
                      href="https://www.linkedin.com/school/indian-institute-of-foreign-trade/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer transition-colors flex items-center gap-2"
                    >
                      <Linkedin size={20} />
                      LinkedIn
                    </a>
                    <a 
                      href="https://www.facebook.com/share/1GmtNZLbWS/?mibextid=wwXIfr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-[#1877f2] text-white rounded hover:bg-[#0e5fc7] cursor-pointer transition-colors flex items-center gap-2"
                    >
                      <Facebook size={20} />
                      Facebook
                    </a>
                    <a 
                      href="https://x.com/iift_official?s=20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 cursor-pointer transition-colors flex items-center gap-2"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                      X (Twitter)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#0a1e7d] text-white py-8 px-4 lg:px-12">
          <div className="max-w-6xl mx-auto text-center">
            <p className="mb-2">
              © 2026 Indian Institute of Foreign Trade. All rights reserved.
            </p>
            <p className="text-sm text-gray-300">
              Global Business Research Conference (GBRC) 2026
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

// Main App Component with Router
export default function App() {
  return <RouterProvider router={router} />;
}