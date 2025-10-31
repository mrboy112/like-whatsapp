
import React, { useState } from 'react';
import { PaperclipIcon, MicrophoneIcon, PaperAirplaneIcon, EmojiHappyIcon } from './Icons';

interface MessageInputProps {
  onSend: (text: string, type: 'text' | 'image' | 'voice') => void;
}

export const MessageInput: React.FC<MessageInputProps> = ({ onSend }) => {
  const [text, setText] = useState('');
  const fileInputRef = React.useRef<HTMLInputElement>(null);


  const handleSend = () => {
    if (text.trim()) {
      onSend(text, 'text');
      setText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };
  
  const handleAttachClick = () => {
    fileInputRef.current?.click();
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const fileName = e.target.files[0].name;
      onSend(`Image: ${fileName}`, 'image');
    }
  }

  return (
    <div className="p-4 bg-black/20">
      <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
        <button className="text-pink-200 hover:text-white p-2">
            <EmojiHappyIcon className="w-6 h-6" />
        </button>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="flex-1 bg-transparent text-white placeholder-pink-200 focus:outline-none mx-2"
        />
        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*,video/*"/>
        <button onClick={handleAttachClick} className="text-pink-200 hover:text-white p-2">
          <PaperclipIcon className="w-6 h-6" />
        </button>
         <button onClick={() => onSend('Voice note', 'voice')} className="text-pink-200 hover:text-white p-2">
          <MicrophoneIcon className="w-6 h-6" />
        </button>
        <button
          onClick={handleSend}
          className="bg-pink-500 hover:bg-pink-600 text-white rounded-full p-2 ml-2 transition-transform duration-200 active:scale-90"
        >
          <PaperAirplaneIcon className="w-6 h-6" />
        </button>
      </div>
       <p className="text-center text-xs text-pink-300 mt-2">Messages are end-to-end encrypted 💞</p>
    </div>
  );
};
