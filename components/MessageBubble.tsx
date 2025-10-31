
import React, { useState } from 'react';
import { Message } from '../types';
import { ME } from '../constants';
import { format } from 'date-fns';
import { CheckCircleIcon, DotsVerticalIcon, ImageIcon, MicrophoneIcon, StarIcon } from './Icons';

interface MessageBubbleProps {
  message: Message;
  onAddPromise: (message: Message) => void;
}

const renderContent = (message: Message) => {
    switch (message.type) {
        case 'image':
            return (
                <div className="p-2 rounded-lg bg-black/30">
                    <img src="https://picsum.photos/seed/sunset/300/200" alt="Shared moment" className="rounded-md" />
                    <p className="text-sm mt-2">{message.text}</p>
                </div>
            );
        case 'voice':
            return (
                <div className="flex items-center space-x-2">
                    <MicrophoneIcon className="w-5 h-5"/>
                    <div className="w-32 h-1 bg-white/50 rounded-full">
                        <div className="w-3/4 h-full bg-white rounded-full"></div>
                    </div>
                    <span className="text-xs">0:42</span>
                </div>
            );
        case 'text':
        default:
            return <p>{message.text}</p>;
    }
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onAddPromise }) => {
  const [showMenu, setShowMenu] = useState(false);
  const isMe = message.sender.id === ME.id;

  const handlePromiseClick = () => {
    onAddPromise(message);
    setShowMenu(false);
  }

  return (
    <div className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
        {!isMe && <img src={message.sender.avatarUrl} alt={message.sender.name} className="w-8 h-8 rounded-full self-start" />}
      <div
        className={`relative max-w-xs md:max-w-md px-4 py-2 rounded-2xl ${
          isMe
            ? 'bg-blue-500 text-white rounded-br-lg'
            : 'bg-pink-500 text-white rounded-bl-lg'
        }`}
      >
        <div onMouseEnter={() => setShowMenu(true)} onMouseLeave={() => setShowMenu(false)}>
            {renderContent(message)}
            {showMenu && (
                <div className={`absolute top-1/2 -translate-y-1/2 ${isMe ? '-left-8' : '-right-8'} `}>
                    <button onClick={handlePromiseClick} className="p-1 rounded-full bg-white/20 hover:bg-white/40 text-white transition-all">
                        <StarIcon className="w-4 h-4"/>
                    </button>
                </div>
            )}
        </div>
        <div className="flex items-center justify-end text-xs text-white/70 mt-1 space-x-1">
          <span>{format(message.timestamp, 'p')}</span>
          {isMe && (
            <CheckCircleIcon
              className={`w-4 h-4 ${
                message.status === 'seen' ? 'text-blue-300' : 'text-gray-300'
              }`}
            />
          )}
        </div>
      </div>
    </div>
  );
};
