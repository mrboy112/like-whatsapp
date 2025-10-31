import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { ChatHeader } from './ChatHeader';
import { MessageBubble } from './MessageBubble';
import { MessageInput } from './MessageInput';
import { TypingIndicator } from './TypingIndicator';

interface ChatViewProps {
  messages: Message[];
  promises: Message[];
  onSendMessage: (text: string, type: 'text' | 'image' | 'voice') => void;
  onAddPromise: (message: Message) => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ messages, promises, onSendMessage, onAddPromise }) => {
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string, type: 'text' | 'image' | 'voice') => {
    onSendMessage(text, type);
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 2000);
  };

  return (
    <div className="h-full w-full flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-pink-500 to-rose-400 z-0">
        <div className="hearts-bg">
          <div></div><div></div><div></div><div></div>
        </div>
      </div>
      <div className="relative z-10 flex flex-col h-full bg-black/20 backdrop-blur-sm">
        <ChatHeader promises={promises} />
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} onAddPromise={onAddPromise} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
        <MessageInput onSend={handleSend} />
      </div>
       {/* FIX: Removed non-standard `jsx="true"` prop from the style tag. */}
       <style>{`
        .hearts-bg div {
          position: absolute;
          width: 40px;
          height: 40px;
          background-color: rgba(255, 255, 255, 0.1);
          bottom: -50px;
          animation: hearts 25s linear infinite;
        }
        .hearts-bg div:before,
        .hearts-bg div:after {
          content: '';
          position: absolute;
          width: 40px;
          height: 40px;
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
        }
        .hearts-bg div:before {
          top: -20px;
          left: 0;
        }
        .hearts-bg div:after {
          top: 0;
          left: 20px;
        }
        .hearts-bg div:nth-child(1) { left: 10%; animation-duration: 15s; }
        .hearts-bg div:nth-child(2) { left: 30%; animation-duration: 20s; animation-delay: 2s; }
        .hearts-bg div:nth-child(3) { left: 60%; animation-duration: 25s; animation-delay: 5s; }
        .hearts-bg div:nth-child(4) { left: 85%; animation-duration: 18s; animation-delay: 8s; }
        @keyframes hearts {
          0% { transform: translateY(0) rotate(0); opacity: 1; }
          100% { transform: translateY(-100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
