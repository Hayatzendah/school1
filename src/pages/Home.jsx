import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Seo from '../components/Seo';
import HomeHero from '../components/sections/home/HomeHero';
import HomeHighlights from '../components/sections/home/HomeHighlights';
import HomeWelcome from '../components/sections/home/HomeWelcome';
import HomeMissionVision from '../components/sections/home/HomeMissionVision';
import HomeValues from '../components/sections/home/HomeValues';
import HomeBeliefs from '../components/sections/home/HomeBeliefs';
import HomeGoals from '../components/sections/home/HomeGoals';
import HomeCurriculum from '../components/sections/home/HomeCurriculum';
import HomeSchedule from '../components/sections/home/HomeSchedule';
import HomeSafety from '../components/sections/home/HomeSafety';
import HomeParents from '../components/sections/home/HomeParents';
import HomeFinalCta from '../components/sections/home/HomeFinalCta';
import { homeContent, seoContent, structuredData } from '../content/homeContent';

const Home = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Handle smooth scrolling to sections
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  // Handle CTA clicks
  const handlePrimaryCta = () => {
    scrollToSection('curriculum');
  };

  const handleSecondaryCta = () => {
    scrollToSection('cta');
  };

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = homeContent.navSections.map(s => s.id);
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main>
      {/* SEO Component */}
      <Seo
        title={seoContent.title}
        description={seoContent.description}
        canonical={seoContent.canonical}
        ogImage={seoContent.ogImage}
        twitterImage={seoContent.twitterImage}
        structuredData={structuredData}
      />

      {/* Sticky Navigation */}
      <nav 
        className="sticky top-0 z-50 bg-white shadow-md"
        aria-label="Page navigation"
      >
        <div className="container mx-auto px-4">
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full py-4 flex items-center justify-between text-gray-900"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="font-semibold">Jump to section</span>
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
            
            {/* Mobile Dropdown Menu */}
            {isMobileMenuOpen && (
              <div 
                id="mobile-menu"
                className="bg-white border-t border-gray-200 pb-4"
              >
                <ul className="space-y-2">
                  {homeContent.navSections.map((section) => (
                    <li key={section.id}>
                      <button
                        onClick={() => scrollToSection(section.id)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                          activeSection === section.id
                            ? 'bg-blue-100 text-blue-700 font-medium'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {section.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Desktop Horizontal Links */}
          <div className="hidden md:flex overflow-x-auto py-4 gap-2">
            {homeContent.navSections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  activeSection === section.id
                    ? 'bg-blue-600 text-white font-medium'
                    : 'text-gray-700 hover:bg-blue-50'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <HomeHero 
        content={homeContent.hero}
        onPrimaryCtaClick={handlePrimaryCta}
        onSecondaryCtaClick={handleSecondaryCta}
      />

      {/* Highlights Section */}
      <HomeHighlights content={homeContent.highlights} />

      {/* Welcome Section */}
      <HomeWelcome content={homeContent.welcome} />

      {/* Mission & Vision Section */}
      <HomeMissionVision content={homeContent.missionVision} />

      {/* Values Section */}
      <HomeValues content={homeContent.values} />

      {/* Beliefs Section */}
      <HomeBeliefs content={homeContent.beliefs} />

      {/* Goals Section */}
      <HomeGoals content={homeContent.goals} />

      {/* Curriculum Section */}
      <HomeCurriculum content={homeContent.curriculum} />

      {/* Schedule Section */}
      <HomeSchedule content={homeContent.schedule} />

      {/* Safety Section */}
      <HomeSafety content={homeContent.safety} />

      {/* Parents Section */}
      <HomeParents content={homeContent.parents} />

      {/* Final CTA Section */}
      <HomeFinalCta 
        content={homeContent.finalCta}
        onPrimaryCtaClick={() => alert('Admissions application form coming soon!')}
        onSecondaryCtaClick={() => alert('Information request form coming soon!')}
      />
    </main>
  );
};

export default Home;
