import { useState, useEffect } from "react";
import { Menu, X, FileText, ChevronLeft, ChevronRight, Instagram, Linkedin, Facebook } from "lucide-react";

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

export { iiftLogo, gbrcLogo };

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
    <>Rest of the content continues in the next file...</>
  );
}
