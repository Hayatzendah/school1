import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import Seo from '../components/Seo';
import ProgramsHero from '../components/sections/programs/ProgramsHero';
import ProgramsQuickHighlights from '../components/sections/programs/ProgramsQuickHighlights';
import ProgramsCurriculumOverview from '../components/sections/programs/ProgramsCurriculumOverview';
import ProgramsEarlyYears from '../components/sections/programs/ProgramsEarlyYears';
import ProgramsKindergartenEnglish from '../components/sections/programs/ProgramsKindergartenEnglish';
import ProgramsELA from '../components/sections/programs/ProgramsELA';
import ProgramsELAScopeSequence from '../components/sections/programs/ProgramsELAScopeSequence';
import ProgramsScience from '../components/sections/programs/ProgramsScience';
import ProgramsKindergartenScience from '../components/sections/programs/ProgramsKindergartenScience';
import ProgramsSpecialistSupport from '../components/sections/programs/ProgramsSpecialistSupport';
import ProgramsDailySchedule from '../components/sections/programs/ProgramsDailySchedule';
import ProgramsAssessmentCTA from '../components/sections/programs/ProgramsAssessmentCTA';
import programsPage from '../content/programsContent';

const Programs = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('programs-top');

  // Handle smooth scrolling to sections
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = programsPage.anchors.map(a => a.id);
      const scrollPosition = window.scrollY + 150;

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
    <main className="min-h-screen">
      {/* SEO Component */}
      <Seo
        title={programsPage.seo.title}
        description={programsPage.seo.description}
        canonical={programsPage.seo.canonicalPath}
        ogImage={programsPage.seo.ogImage}
        structuredData={programsPage.structuredData}
      />

      {/* Hero Section */}
      <ProgramsHero content={programsPage.hero} onScrollToSection={scrollToSection} />

      {/* Sticky In-Page Navigation */}
      <nav
        className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200"
        aria-label="Page navigation"
      >
        <div className="container mx-auto px-4">
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full py-3 flex items-center justify-between text-gray-900"
              aria-expanded={isMobileMenuOpen}
              aria-controls="programs-mobile-menu"
            >
              <span className="font-semibold text-sm">Jump to section</span>
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>

            {/* Mobile Dropdown Menu */}
            {isMobileMenuOpen && (
              <div
                id="programs-mobile-menu"
                className="bg-white border-t border-gray-200 py-2 max-h-96 overflow-y-auto"
              >
                <ul className="space-y-1">
                  {programsPage.anchors.map((anchor) => (
                    <li key={anchor.id}>
                      <button
                        onClick={() => scrollToSection(anchor.id)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors text-sm ${
                          activeSection === anchor.id
                            ? 'bg-blue-100 text-blue-700 font-medium'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {anchor.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Desktop Horizontal Links */}
          <div className="hidden md:flex overflow-x-auto py-2 gap-1">
            {programsPage.anchors.map((anchor) => (
              <button
                key={anchor.id}
                onClick={() => scrollToSection(anchor.id)}
                className={`px-3 py-2 rounded-lg whitespace-nowrap transition-colors text-sm font-medium ${
                  activeSection === anchor.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-blue-50'
                }`}
              >
                {anchor.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* All Sections */}
      <ProgramsQuickHighlights content={programsPage.highlights} />
      <ProgramsCurriculumOverview content={programsPage.curriculum} />
      <ProgramsEarlyYears content={programsPage.earlyYears} />
      <ProgramsKindergartenEnglish content={programsPage.kgEnglish} />
      <ProgramsELA content={programsPage.ela} />
      <ProgramsELAScopeSequence content={programsPage.elaScope} />
      <ProgramsScience content={programsPage.science} />
      <ProgramsKindergartenScience content={programsPage.kgScience} />
      <ProgramsSpecialistSupport content={programsPage.support} />
      <ProgramsDailySchedule content={programsPage.schedule} />
      <ProgramsAssessmentCTA content={programsPage.cta} />
    </main>
  );
};

export default Programs;
