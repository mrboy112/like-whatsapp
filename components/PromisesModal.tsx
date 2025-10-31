
import React from 'react';
import { Message } from '../types';
import { format } from 'date-fns';
import { StarIcon, XIcon } from './Icons';
import { ME } from '../constants';

interface PromisesModalProps {
  promises: Message[];
  onClose: () => void;
}

export const PromisesModal: React.FC<PromisesModalProps> = ({ promises, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="relative bg-gradient-to-br from-gray-800 via-slate-900 to-black rounded-2xl shadow-2xl max-w-md w-full text-white border-2 border-yellow-400/50 flex flex-col h-[70vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-yellow-400/20">
            <div className="flex items-center space-x-2">
                <StarIcon className="w-6 h-6 text-yellow-300"/>
                <h2 className="text-xl font-bold text-yellow-200">Our Promises</h2>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
                <XIcon className="w-6 h-6"/>
            </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {promises.length > 0 ? (
                promises.map(promise => {
                    const isMe = promise.sender.id === ME.id;
                    return (
                        <div key={promise.id} className={`p-3 rounded-lg border ${isMe ? 'border-blue-400/30 bg-blue-900/20' : 'border-pink-400/30 bg-pink-900/20'}`}>
                            <p className="text-white italic">"{promise.text}"</p>
                            <div className="text-xs text-gray-400 mt-2 text-right">
                                - {promise.sender.name}, {format(promise.timestamp, 'MMM d')}
                            </div>
                        </div>
                    )
                })
            ) : (
                <div className="text-center text-gray-400 h-full flex flex-col items-center justify-center">
                    <StarIcon className="w-12 h-12 text-gray-600 mb-4"/>
                    <p>No promises saved yet.</p>
                    <p className="text-sm">Long-press a message to save it as a promise.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
