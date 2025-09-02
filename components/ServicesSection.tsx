'use client';

import React from 'react';
import { useLanguage } from './LanguageProvider';
import { 
  Cog, 
  Wrench, 
  Users, 
  Truck, 
  Headphones, 
  Settings, 
  GraduationCap, 
  Shield 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const serviceImages = [
  'https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
  'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
  'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
  'https://images.pexels.com/photos/1108717/pexels-photo-1108717.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
  'https://images.pexels.com/photos/236698/pexels-photo-236698.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
  'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
  'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
  'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
];

const serviceIcons = [Cog, Wrench, Users, Truck, Headphones, Settings, GraduationCap, Shield];

export default function ServicesSection() {
  const { t } = useLanguage();

  const services = [
    { title: 'service1Title', desc: 'service1Desc' },
    { title: 'service2Title', desc: 'service2Desc' },
    { title: 'service3Title', desc: 'service3Desc' },
    { title: 'service4Title', desc: 'service4Desc' },
    { title: 'service5Title', desc: 'service5Desc' },
    { title: 'service6Title', desc: 'service6Desc' },
    { title: 'service7Title', desc: 'service7Desc' },
    { title: 'service8Title', desc: 'service8Desc' },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-[#cac0bf]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#594f4d] mb-4">
            {t('servicesTitle')}
          </h2>
          <p className="text-xl text-[#594f4d]/70 max-w-2xl mx-auto">
            {t('servicesSubtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = serviceIcons[index];
            return (
              <Card
                key={index}
                className="group overflow-hidden bg-white border-[#cac0bf]/20 hover:border-[#2596be]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                {/* Service Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={serviceImages[index]}
                    alt={t(service.title)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#594f4d]/80 to-transparent"></div>
                  
                  {/* Service Icon */}
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-[#2596be] p-3 rounded-lg">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#594f4d] mb-3">
                    {t(service.title)}
                  </h3>
                  <p className="text-[#594f4d]/70 mb-4 leading-relaxed">
                    {t(service.desc)}
                  </p>
                  <Button
                    size="sm"
                    className="w-full bg-[#2596be] hover:bg-[#2596be]/90 text-white rounded-lg transition-all duration-200"
                  >
                    {t('enquireNow')}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}