'use client';

import React, { useState } from 'react';
import { useLanguage } from './LanguageProvider';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { key: 'home', href: '#home' },
    { key: 'services', href: '#services' },
    { key: 'ecatalog', href: '#ecatalog' },
    { key: 'contact', href: '#contact' },
    { key: 'about', href: '#about' },
    { key: 'team', href: '#team' },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-[#cac0bf]/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-2xl font-bold text-[#594f4d]">MMCO</div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-[#594f4d] hover:text-[#2596be] transition-colors duration-200 font-medium"
              >
                {t(item.key)}
              </a>
            ))}
          </div>

          {/* Language Toggle */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-[#cac0bf]/20 rounded-lg p-1">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
                  language === 'en'
                    ? 'bg-[#594f4d] text-white'
                    : 'text-[#594f4d] hover:bg-[#cac0bf]/30'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('ar')}
                className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
                  language === 'ar'
                    ? 'bg-[#594f4d] text-white'
                    : 'text-[#594f4d] hover:bg-[#cac0bf]/30'
                }`}
              >
                العربية
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-[#594f4d]"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-[#cac0bf]/20">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="block px-3 py-2 text-[#594f4d] hover:text-[#2596be] hover:bg-[#cac0bf]/10 rounded-md transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}