
import React, { useState, useEffect } from 'react';
import { LockScreen } from './components/LockScreen';
import { ChatView } from './components/ChatView';
import { QuoteOfTheDayModal } from './components/QuoteOfTheDayModal';
import { LOVE_QUOTES } from './constants';
import { Message, User } from './types';
import { ME, GIRLFRIEND, INITIAL_MESSAGES } from './constants';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [todaysQuote, setTodaysQuote] = useState('');
  
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [promises, setPromises] = useState<Message[]>([]);

  useEffect(() => {
    if (isAuthenticated) {
      const randomQuote = LOVE_QUOTES[Math.floor(Math.random() * LOVE_QUOTES.length)];
      setTodaysQuote(randomQuote);
      // Show quote modal once per session after a short delay
      const timer = setTimeout(() => setShowQuoteModal(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated]);

  const handleUnlock = () => {
    setIsAuthenticated(true);
  };

  const handleSendMessage = (text: string, type: 'text' | 'image' | 'voice' = 'text') => {
    const newMessage: Message = {
      id: Date.now(),
      text: text,
      timestamp: new Date(),
      sender: ME,
      type: type,
      status: 'sent',
    };
    setMessages(prev => [...prev, newMessage]);

    // Simulate girlfriend's reply
    setTimeout(() => {
        const replyMessage: Message = {
            id: Date.now() + 1,
            text: "I love you too! ❤️",
            timestamp: new Date(),
            sender: GIRLFRIEND,
            type: 'text',
            status: 'delivered'
        };
        setMessages(prev => [...prev, replyMessage]);
    }, 2500);
  };

  const handleAddPromise = (message: Message) => {
    if (!promises.find(p => p.id === message.id)) {
        setPromises(prev => [...prev, message]);
    }
  };

  if (!isAuthenticated) {
    return <LockScreen onUnlock={handleUnlock} />;
  }

  return (
    <div className="h-screen w-screen bg-gray-900 font-sans">
      <ChatView 
        messages={messages} 
        promises={promises} 
        onSendMessage={handleSendMessage} 
        onAddPromise={handleAddPromise} 
      />
      {showQuoteModal && (
        <QuoteOfTheDayModal
          quote={todaysQuote}
          onClose={() => setShowQuoteModal(false)}
        />
      )}
    </div>
  );
};

export default App;
