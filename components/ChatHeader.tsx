
import React, { useState, useEffect } from 'react';
import { GIRLFRIEND, TOGETHER_SINCE, ME } from '../constants';
import { Message } from '../types';
import { ProfileModal } from './ProfileModal';
import { PromisesModal } from './PromisesModal';
import { HeartIcon, StarIcon } from './Icons';

interface ChatHeaderProps {
    promises: Message[];
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ promises }) => {
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPromisesModal, setShowPromisesModal] = useState(false);
  const [timeTogether, setTimeTogether] = useState('');

  useEffect(() => {
    const calculateTime = () => {
        const now = new Date();
        const diff = now.getTime() - TOGETHER_SINCE.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        setTimeTogether(`${days} days`);
    };
    calculateTime();
    const interval = setInterval(calculateTime, 1000 * 60 * 60); // Update every hour
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header className="flex items-center justify-between p-3 bg-white/10 shadow-lg">
        <div className="flex items-center space-x-3">
          <img
            src={GIRLFRIEND.avatarUrl}
            alt={GIRLFRIEND.name}
            className="w-12 h-12 rounded-full border-2 border-pink-300 cursor-pointer"
            onClick={() => setShowProfileModal(true)}
          />
          <div>
            <h2 className="text-lg font-bold text-white">{GIRLFRIEND.name}</h2>
            <div className="flex items-center space-x-1 text-pink-200 text-xs">
                <HeartIcon className="w-3 h-3"/>
                <span>Together for {timeTogether}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
             <button onClick={() => setShowPromisesModal(true)} className="relative text-white p-2 rounded-full hover:bg-white/20 transition-colors">
                <StarIcon className="w-6 h-6" />
                {promises.length > 0 && 
                    <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-red-500 text-white text-xs leading-tight text-center">
                        {promises.length}
                    </span>
                }
            </button>
        </div>
      </header>
      {showProfileModal && (
        <ProfileModal 
            user1={ME} 
            user2={GIRLFRIEND} 
            togetherSince={TOGETHER_SINCE} 
            onClose={() => setShowProfileModal(false)} 
        />
      )}
      {showPromisesModal && (
        <PromisesModal promises={promises} onClose={() => setShowPromisesModal(false)} />
      )}
    </>
  );
};
