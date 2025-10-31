
import React from 'react';
import { HeartIcon } from './Icons';

interface QuoteOfTheDayModalProps {
  quote: string;
  onClose: () => void;
}

export const QuoteOfTheDayModal: React.FC<QuoteOfTheDayModalProps> = ({ quote, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="relative bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl shadow-2xl p-8 max-w-md w-full text-white text-center border-2 border-white/20 transform transition-all duration-300 scale-95 hover:scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <HeartIcon className="w-12 h-12 text-pink-200 mx-auto mb-4 animate-pulse" />
        <h3 className="text-xl font-bold mb-2 text-pink-100">A Little Reminder...</h3>
        <p className="text-lg italic leading-relaxed">"{quote}"</p>
        <button
          onClick={onClose}
          className="mt-8 bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-6 rounded-full transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};
