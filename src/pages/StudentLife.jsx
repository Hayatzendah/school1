// src/pages/StudentLife.jsx
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import Seo from '../components/Seo';
import StudentLifeHero from '../components/sections/studentLife/StudentLifeHero';
import StudentLifeSecurity from '../components/sections/studentLife/StudentLifeSecurity';
import StudentLifeEmergency from '../components/sections/studentLife/StudentLifeEmergency';
import StudentLifeTransport from '../components/sections/studentLife/StudentLifeTransport';
import StudentLifeLibrary from '../components/sections/studentLife/StudentLifeLibrary';
import StudentLifeDigitalCitizenship from '../components/sections/studentLife/StudentLifeDigitalCitizenship';
import StudentLifePersonalItems from '../components/sections/studentLife/StudentLifePersonalItems';
import StudentLifeHealthMedication from '../components/sections/studentLife/StudentLifeHealthMedication';
import StudentLifeRespectfulCommunity from '../components/sections/studentLife/StudentLifeRespectfulCommunity';
import studentLifePage from '../content/studentLifeContent';

const StudentLife = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('life-top');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = studentLifePage.anchors.map((a) => a.id);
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
    <main className="min-h-screen bg-white">
      <Seo
        title={studentLifePage.seo.title}
        description={studentLifePage.seo.description}
        canonical={studentLifePage.seo.canonicalPath}
        ogImage={studentLifePage.seo.ogImage}
        structuredData={studentLifePage.structuredData}
      />

      <StudentLifeHero content={studentLifePage.hero} onScrollToSection={scrollToSection} />

      <nav
        className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-200"
        aria-label="Page navigation"
      >
        <div className="container mx-auto px-4">
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full py-3 flex items-center justify-between text-gray-900"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="font-semibold text-sm">Jump to section</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${isMobileMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {isMobileMenuOpen && (
              <div className="bg-white border-t border-gray-200 py-2 max-h-96 overflow-y-auto">
                {studentLifePage.anchors.map((anchor) => (
                  <button
                    key={anchor.id}
                    onClick={() => scrollToSection(anchor.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors text-sm ${
                      activeSection === anchor.id
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {anchor.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="hidden md:flex overflow-x-auto py-2 gap-1">
            {studentLifePage.anchors.map((anchor) => (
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

      <StudentLifeSecurity content={studentLifePage.security} />
      <StudentLifeEmergency content={studentLifePage.emergency} />
      <StudentLifeTransport content={studentLifePage.transport} />
      <StudentLifeLibrary content={studentLifePage.library} />
      <StudentLifeDigitalCitizenship content={studentLifePage.digital} />
      <StudentLifePersonalItems content={studentLifePage.belongings} />
      <StudentLifeHealthMedication content={studentLifePage.health} />
      <StudentLifeRespectfulCommunity content={studentLifePage.community} />
    </main>
  );
};

export default StudentLife;
