
import React from 'react';
import { User } from '../types';
import { format } from 'date-fns';
import { HeartIcon, XIcon } from './Icons';

interface ProfileModalProps {
  user1: User;
  user2: User;
  togetherSince: Date;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ user1, user2, togetherSince, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="relative bg-gradient-to-br from-gray-800 via-slate-900 to-black rounded-2xl shadow-2xl p-8 max-w-md w-full text-white border-2 border-pink-500/50"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <XIcon className="w-6 h-6"/>
        </button>
        <div className="flex items-center justify-center -space-x-8 mb-6">
            <img src={user1.avatarUrl} alt={user1.name} className="w-24 h-24 rounded-full border-4 border-blue-400" />
            <img src={user2.avatarUrl} alt={user2.name} className="w-24 h-24 rounded-full border-4 border-pink-400" />
        </div>
        <div className="text-center">
            <h2 className="text-2xl font-bold">{user1.name} & {user2.name}</h2>
            <div className="flex items-center justify-center space-x-2 mt-2 text-pink-300">
                <HeartIcon className="w-5 h-5"/>
                <span>Together Since</span>
            </div>
            <p className="text-lg text-gray-300">{format(togetherSince, 'MMMM do, yyyy')}</p>
        </div>
        <p className="text-center mt-6 text-sm text-gray-400">This is our special place, where every message is a memory.</p>
      </div>
    </div>
  );
};
