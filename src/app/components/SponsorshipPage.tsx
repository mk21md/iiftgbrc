import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ArrowLeft, Crown, Star, Award, Users, Mail, Phone, Check, Target, TrendingUp, Building2, MessageCircle, Calendar, MapPin, Download } from "lucide-react";
import iiftLogo from "figma:asset/36de009b770ebe6cd76cebdc9ad152119fb3bf72.png";
import gbrcLogo from "figma:asset/3aa0fbd607337e3d8be0ef884875c3a6bece0432.png";
import conferenceBrochure from "figma:asset/07be92940ff4022d5258324a84b89772c25545b1.png";
import sponsorshipDoc from "figma:asset/db4a3548460184d2856192da88b7e00e08d54d3a.png";
import iiftBuilding from "figma:asset/6019b6f30bb4ce4dcc989d3d76606f5784fc15c6.png";

export function SponsorshipPage() {
  const [showSplash, setShowSplash] = useState(true);

  // Splash screen timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sponsorshipTiers = [
    {
      id: "platinum",
      name: "PLATINUM",
      price: "₹2,00,000 & above",
      badgeColor: "bg-gradient-to-r from-yellow-400 to-yellow-500",
      borderColor: "border-yellow-400",
      benefits: [
        "1–2 speaking slots at the conference",
        "Exhibition stall for showcasing products or services",
        "Promotional material placement in attendee bags",
        "Logo branding on conference certificates",
        "Logo inclusion in conference proceedings",
        "Logo printed on conference merchandise (attendee bags)",
        "Social media promotion across conference channels",
        "On-site branding through banners, posters, and digital screens",
        "Acknowledgement during opening and closing ceremonies",
        "Listing on the official conference website"
      ]
    },
    {
      id: "gold",
      name: "GOLD",
      price: "₹1,50,000",
      badgeColor: "bg-gradient-to-r from-yellow-500 to-orange-500",
      borderColor: "border-yellow-500",
      benefits: [
        "Exhibition stall for products/services",
        "Promotional material placement in attendee bags",
        "Logo printed on conference merchandise",
        "Social media promotion",
        "On-site branding through banners and digital displays",
        "Acknowledgement during opening and closing ceremonies",
        "Listing on the conference website"
      ]
    },
    {
      id: "silver",
      name: "SILVER",
      price: "₹1,00,000",
      badgeColor: "bg-gradient-to-r from-gray-400 to-gray-500",
      borderColor: "border-gray-400",
      benefits: [
        "Exhibition stall for products/services",
        "Promotional material placement in attendee bags",
        "Social media promotion",
        "On-site branding",
        "Acknowledgement during conference ceremonies",
        "Listing on the conference website"
      ]
    },
    {
      id: "bronze",
      name: "BRONZE",
      price: "₹50,000",
      badgeColor: "bg-gradient-to-r from-orange-600 to-orange-700",
      borderColor: "border-orange-600",
      benefits: [
        "Promotional material placement in attendee bags",
        "Social media promotion",
        "On-site branding",
        "Acknowledgement during conference ceremonies",
        "Listing on the conference website"
      ]
    }
  ];

  const awardSponsors = [
    {
      title: "Overall Best Paper Award",
      type: "ACADEMIC AWARD",
      price: "₹50,000",
      description: "Recognizing the best research paper presented at the conference.",
      prizes: null,
      benefits: [
        "Certificate for winner",
        "Branding in all communications"
      ]
    },
    {
      title: "Research Track Awards",
      type: "ACADEMIC AWARD",
      price: "₹30,000",
      description: "Top research submission awards across 7 conference tracks (₹30,000 per track).",
      prizes: [
        { position: "1st Prize", amount: "₹15,000" },
        { position: "2nd Prize", amount: "₹10,000" },
        { position: "3rd Prize", amount: "₹5,000" }
      ],
      benefits: [
        "Certificates for winners",
        "Branding in all communications"
      ]
    },
    {
      title: "Doctoral Colloquium Award",
      type: "ACADEMIC AWARD",
      price: "₹50,000",
      description: "Single award recognizing excellence in doctoral research.",
      prizes: null,
      benefits: [
        "Certificate for winner",
        "Branding in all communications"
      ]
    },
    {
      title: "Poster Presentation Awards",
      type: "ACADEMIC AWARD",
      price: "₹50,000",
      description: "Recognize excellence in poster presentations.",
      prizes: [
        { position: "1st Prize", amount: "₹25,000" },
        { position: "2nd Prize", amount: "₹15,000" },
        { position: "3rd Prize", amount: "₹10,000" }
      ],
      benefits: [
        "Certificates for winners",
        "Branding in all communications"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-blue-100">
      {/* Animated Splash Screen */}
      {showSplash && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a1e7d] animate-fadeIn">
          <div className="text-center animate-scaleIn">
            <div className="flex items-center justify-center gap-6 mb-8">
              <img src={iiftLogo} alt="IIFT Logo" className="h-20 object-contain animate-slideInLeft" />
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-2 animate-pulse">
                <img src={gbrcLogo} alt="GBRC 2026 Logo" className="w-full h-full object-contain" />
              </div>
            </div>

            <div className="space-y-4 animate-slideUp">
              <h1 className="text-5xl lg:text-7xl font-bold text-white drop-shadow-lg">
                GBRC 2026
              </h1>
              <div className="flex items-center justify-center gap-3">
                <div className="h-1 w-12 bg-orange-500 rounded animate-expandWidth"></div>
                <p className="text-xl lg:text-2xl text-orange-400 font-semibold">
                  Sponsorship & Stalls
                </p>
                <div className="h-1 w-12 bg-orange-500 rounded animate-expandWidth"></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <Link to="/" className="flex items-center gap-2 text-[#0a1e7d] hover:text-blue-600 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-bold">Back</span>
            </Link>
            <div className="flex items-center gap-4">
              <img src={iiftLogo} alt="IIFT Logo" className="h-12 object-contain" />
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-1 border-2 border-[#0a1e7d]">
                <img src={gbrcLogo} alt="GBRC 2026 Logo" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={iiftBuilding} alt="IIFT Building" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-600 mb-4">
            Sponsorship & Stalls
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Partner with GBRC 2026 to reach a diverse community of academics, researchers, industry leaders, and entrepreneurs
          </p>
          <a
            href="https://www.gbrc.online"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-10 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Confirmation for Sponsorship/Stall
          </a>
        </div>
      </section>

      {/* Why Sponsor Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1e7d] text-center mb-4">
            Why Sponsor GBRC 2026?
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Join prestigious organizations in supporting India's premier global business research conference
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-[#0a1e7d] rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-3">
                Targeted Audience
              </h3>
              <p className="text-gray-600 text-sm">
                Connect with 300+ academics, researchers, industry leaders, and policy makers from premier institutions worldwide
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-[#0a1e7d] rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-3">
                Brand Visibility
              </h3>
              <p className="text-gray-600 text-sm">
                Extensive exposure through conference materials, social media campaigns, and academic publications
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-[#0a1e7d] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-3">
                Networking Opportunities
              </h3>
              <p className="text-gray-600 text-sm">
                Direct access to decision-makers, potential partners, clients, and collaborators in global business research
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-[#0a1e7d] rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-3">
                Thought Leadership
              </h3>
              <p className="text-gray-600 text-sm">
                Position your organization as a leader in supporting academic excellence, innovation, and research advancement
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-[#0a1e7d] rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-3">
                Logo Publishing
              </h3>
              <p className="text-gray-600 text-sm">
                Logo publishing on website, certificates and email campaigns reaching thousands of stakeholders
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-[#0a1e7d] rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-3">
                Dedicated Stall
              </h3>
              <p className="text-gray-600 text-sm">
                Dedicated stall for your business to showcase products, services and engage directly with attendees
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-[#0a1e7d] rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0a1e7d] mb-3">
                On-Site Signage
              </h3>
              <p className="text-gray-600 text-sm">
                On-site signage for your business throughout the conference venue ensuring maximum visibility
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsorship Packages */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 text-center mb-4">
            Sponsorship Packages
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Lead the GBRC 2026 experience with high-impact visibility.
          </p>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {sponsorshipTiers.map((tier) => (
              <div
                key={tier.id}
                className={`relative bg-white rounded-3xl shadow-xl overflow-hidden border-t-4 ${tier.borderColor} hover:shadow-2xl transition-all`}
              >
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                        {tier.price}
                      </h3>
                    </div>
                    <span className={`${tier.badgeColor} text-white text-xs font-bold px-4 py-2 rounded-full shadow-md`}>
                      {tier.name}
                    </span>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">
                      {tier.name === "PLATINUM" ? "Platinum Sponsor" : 
                       tier.name === "GOLD" ? "Gold Sponsor" : 
                       tier.name === "SILVER" ? "Silver Sponsor" : "Bronze Sponsor"}
                    </h4>
                  </div>

                  <ul className="space-y-3">
                    {tier.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="mailto:gbrc@iift.ac.in"
                    className="mt-8 block w-full bg-[#0a1e7d] hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-full text-center transition-colors"
                  >
                    Become a {tier.name === "PLATINUM" ? "Platinum" : 
                             tier.name === "GOLD" ? "Gold" : 
                             tier.name === "SILVER" ? "Silver" : "Bronze"} Sponsor
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Award Sponsorships */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 text-center mb-12">
            Award Sponsorships
          </h2>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {awardSponsors.map((award, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl p-6 md:p-8 hover:shadow-2xl transition-all"
              >
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-3xl font-bold text-purple-600">
                    {award.price}
                  </h3>
                  <span className="bg-gradient-to-r from-purple-600 to-purple-700 text-white text-xs font-bold px-4 py-2 rounded-full shadow-md">
                    {award.type}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {award.title}
                </h4>

                <p className="text-gray-600 mb-6">
                  {award.description}
                </p>

                {/* Prize Breakdown */}
                {award.prizes && (
                  <div className="bg-purple-50 rounded-2xl p-4 mb-6 space-y-3">
                    {award.prizes.map((prize, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-gray-700 font-medium">{prize.position}</span>
                        <span className="text-blue-600 font-bold text-lg">{prize.amount}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Benefits */}
                <ul className="space-y-2 mb-6">
                  {award.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="mailto:gbrc@iift.ac.in"
                  className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full text-center transition-colors"
                >
                  Sponsor This Award
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exhibition Stalls */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 text-center mb-4">
              Call for Stalls (Vendor Information)
            </h2>
            <p className="text-center text-gray-600 mb-12">
              Exhibit at the venue and interact directly with attendees.
            </p>

            {/* Stall Pricing */}
            <div className="bg-blue-50 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">
                Stall Fee
              </h3>
              <div className="text-center mb-6">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  ₹15,000 <span className="text-2xl text-gray-600">(2 days)</span>
                </div>
                <div className="text-xl text-gray-600 mt-2">
                  ₹20,000 <span className="text-base text-gray-500">(3 days)</span>
                </div>
              </div>
              <p className="text-center text-gray-600">
                Complete stall package for the conference duration.
              </p>
            </div>

            {/* Stall Inclusions */}
            <div className="mb-8">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Stall Inclusions:</h4>
              <ul className="grid md:grid-cols-2 gap-3">
                {[
                  "Professional canopy setup",
                  "Table and chairs",
                  "Prime conference venue access",
                  "Networking opportunities with attendees",
                  "Product and service showcase space",
                  "Promotional support from organizers"
                ].map((inclusion, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{inclusion}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deadline */}
            <div className="bg-red-50 rounded-2xl p-6 mb-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Deadline
              </h3>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                April 25, 2026
              </div>
              <p className="text-gray-600">
                Final date for stall registration and payment.
              </p>
            </div>

            <a
              href="mailto:gbrc@iift.ac.in"
              className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-8 rounded-full text-center transition-all shadow-lg hover:shadow-xl"
            >
              Register for Stall
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-[#0a1e7d] to-blue-800 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Ready to Partner with Us?
          </h2>
          <p className="text-center text-blue-200 mb-12 text-lg">
            Let's discuss how we can create the perfect package for your organization
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-blue-300 mb-4 text-lg">Contact Information</h3>
                <div className="space-y-4">
                  <a href="mailto:gbrc@iift.ac.in" className="flex items-center gap-3 hover:text-blue-300 transition-colors">
                    <Mail className="w-5 h-5" />
                    <span>gbrc@iift.ac.in</span>
                  </a>
                  <a href="tel:+911126963333" className="flex items-center gap-3 hover:text-blue-300 transition-colors">
                    <Phone className="w-5 h-5" />
                    <span>+91-11-2696 3333</span>
                  </a>
                  <div className="pt-4 border-t border-white/20">
                    <p className="text-sm text-blue-300 mb-3">For Quick Queries:</p>
                    <a href="https://wa.me/917042444515" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-blue-300 transition-colors mb-3">
                      <MessageCircle className="w-5 h-5 text-green-400" />
                      <div>
                        <span className="block font-medium">Yukta Anand</span>
                        <span className="text-sm text-blue-200">+91 7042444515</span>
                      </div>
                    </a>
                    <a href="https://wa.me/918118872573" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-blue-300 transition-colors">
                      <MessageCircle className="w-5 h-5 text-green-400" />
                      <div>
                        <span className="block font-medium">Siddhi Sisodia</span>
                        <span className="text-sm text-blue-200">+91 8118872573</span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-blue-300 mb-4 text-lg">Conference Details</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>6th – 8th May, 2026</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>IIFT Delhi Campus</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>300+ Expected Delegates</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Target className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>International Participants</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:gbrc@iift.ac.in"
              className="inline-block bg-white text-[#0a1e7d] hover:bg-blue-50 font-bold py-4 px-10 rounded-full transition-all shadow-lg text-center"
            >
              Get in Touch
            </a>
            <button
              onClick={() => window.open(conferenceBrochure, '_blank')}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full transition-all shadow-lg"
            >
              <Download className="w-5 h-5" />
              Download Brochure
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2026 GBRC - Global Business Research Conference. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Organized by Indian Institute of Foreign Trade, Delhi
          </p>
        </div>
      </footer>
    </div>
  );
}