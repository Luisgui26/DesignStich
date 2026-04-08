"use client";

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { id: 'about', label: 'Sobre', href: '#about' },
  { id: 'work', label: 'Portfólio', href: '#work' },
  { id: 'services', label: 'Serviços', href: '#services' },
  { id: 'contact', label: 'Contato', href: '#contact' },
];

export function Header() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sectionElements = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean) as HTMLElement[];

    if (!sectionElements.length) {
      return;
    }

    const updateActiveSection = () => {
      const offset = 120;
      let currentSection = sectionElements[0].id;
      let minDistance = Number.POSITIVE_INFINITY;

      for (const section of sectionElements) {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top - offset);

        if (rect.bottom > offset && distance < minDistance) {
          minDistance = distance;
          currentSection = section.id;
        }
      }

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
    };
  }, []);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
        <span className="text-sm uppercase tracking-[0.35em] font-bold text-white/80">Digital Atelier</span>

        <div className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.35em] text-white/70">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setActiveSection(link.id)}
              className={`transition ${
                activeSection === link.id ? 'text-primary' : 'text-white/70'
              } hover:text-primary`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <Button variant="outline" size="sm" className="hidden md:inline-flex">
          Fale conosco
        </Button>
      </div>
    </nav>
  );
}
