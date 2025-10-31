import React from 'react';
import { GIRLFRIEND } from '../constants';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-end gap-2">
      <img src={GIRLFRIEND.avatarUrl} alt={GIRLFRIEND.name} className="w-8 h-8 rounded-full" />
      <div className="px-4 py-3 rounded-2xl rounded-bl-lg bg-pink-500 text-white">
        <div className="flex items-center space-x-1">
            <span className="typing-dot"></span>
            <span className="typing-dot" style={{animationDelay: '0.2s'}}></span>
            <span className="typing-dot" style={{animationDelay: '0.4s'}}></span>
        </div>
      </div>
      {/* FIX: Removed non-standard `jsx="true"` prop from the style tag. */}
      <style>{`
        .typing-dot {
            display: inline-block;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background-color: rgba(255,255,255,0.7);
            animation: bounce 1.4s infinite ease-in-out both;
        }
        @keyframes bounce {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1.0); }
        }
      `}</style>
    </div>
  );
};
