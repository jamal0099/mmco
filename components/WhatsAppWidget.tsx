'use client';

import React, { useState } from 'react';
import { useLanguage } from './LanguageProvider';
import { MessageCircle, Phone, X } from 'lucide-react';

export default function WhatsAppWidget() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const whatsappNumber = '+966501234567'; // Replace with actual WhatsApp number
  const whatsappChatUrl = `https://wa.me/${whatsappNumber}?text=Hello%20MMCO%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.`;
  const whatsappCallUrl = `tel:${whatsappNumber}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Main WhatsApp Button */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>

        {/* Action Menu */}
        {isOpen && (
          <div className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden animate-in slide-in-from-bottom-2 duration-200">
            {/* Chat Option */}
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 hover:bg-green-50 transition-colors duration-200 border-b border-gray-100"
            >
              <div className="bg-green-500 p-2 rounded-full">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-medium text-gray-900">{t('whatsappChat')}</div>
                <div className="text-sm text-gray-500">WhatsApp</div>
              </div>
            </a>

            {/* Call Option */}
            <a
              href={whatsappCallUrl}
              className="flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 hover:bg-blue-50 transition-colors duration-200"
            >
              <div className="bg-[#2596be] p-2 rounded-full">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-medium text-gray-900">{t('whatsappCall')}</div>
                <div className="text-sm text-gray-500">{whatsappNumber}</div>
              </div>
            </a>
          </div>
        )}
      </div>

      {/* Pulse Animation */}
      {!isOpen && (
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
      )}
    </div>
  );
}