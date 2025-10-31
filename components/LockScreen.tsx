import React, { useState, useEffect } from 'react';
import { HeartIcon, LockClosedIcon } from './Icons';

interface LockScreenProps {
  onUnlock: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'loading' | 'locked' | 'create' | 'confirm' | 'enter'>('loading');
  const [nextMode, setNextMode] = useState<'create' | 'enter'>('create');
  const [tempPin, setTempPin] = useState<string>('');
  const [storedPin, setStoredPin] = useState<string | null>(null);

  useEffect(() => {
    // A short delay to prevent flash of content
    const timer = setTimeout(() => {
        const savedPin = localStorage.getItem('loveSyncPin');
        setStoredPin(savedPin);
        setNextMode(savedPin ? 'enter' : 'create');
        setMode('locked');
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const resetCreateFlow = (errorMessage: string) => {
      setError(errorMessage);
      setTimeout(() => {
          setPin('');
          setTempPin('');
          setError(null);
          setMode('create');
      }, 1000);
  }

  const handlePinComplete = (newPin: string) => {
    switch (mode) {
        case 'create':
            setTempPin(newPin);
            setPin('');
            setMode('confirm');
            break;
        case 'confirm':
            if (newPin === tempPin) {
                localStorage.setItem('loveSyncPin', newPin);
                onUnlock();
            } else {
                resetCreateFlow("PINs don't match. Let's try again.");
            }
            break;
        case 'enter':
            if (newPin === storedPin) {
                onUnlock();
            } else {
                setError('PIN is incorrect');
                 setTimeout(() => {
                    setPin('');
                    setError(null);
                }, 800);
            }
            break;
    }
  }

  const handlePinChange = (value: string) => {
    if (error) setError(null);
    if (pin.length < 4) {
      const newPin = pin + value;
      setPin(newPin);
      if (newPin.length === 4) {
        handlePinComplete(newPin);
      }
    }
  };

  const handleDelete = () => {
    if (error) setError(null);
    setPin(p => p.slice(0, -1));
  }
  
  const getPromptText = () => {
      switch(mode) {
          case 'create':
              return 'Create a 4-digit PIN';
          case 'confirm':
              return 'Confirm your PIN';
          case 'enter':
              return 'Enter your PIN';
          default:
              return 'Loading...';
      }
  }

  const pinDots = Array.from({ length: 4 }).map((_, index) => (
    <div
      key={index}
      className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
        pin.length > index ? 'bg-pink-400 border-pink-400' : 'border-pink-200'
      }`}
    ></div>
  ));

  const numpadKeys = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    '', '0', '⌫'
  ];

  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen bg-gradient-to-br from-red-500 via-pink-500 to-rose-400 text-white p-4">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4">
          <HeartIcon className="w-16 h-16 text-white animate-pulse" />
        </div>
        <h1 className="text-3xl font-bold tracking-wider">LoveSync</h1>
        <p className="text-pink-100 mt-1">Our Private Space</p>
      </div>

      {mode === 'locked' || mode === 'loading' ? (
        <div 
          className="flex flex-col items-center my-12 flex-1 justify-center cursor-pointer group" 
          onClick={() => mode === 'locked' && setMode(nextMode)}
        >
            <div className={`p-6 bg-white/20 rounded-full transition-all duration-300 transform ${mode === 'locked' ? 'group-hover:bg-white/30 group-active:scale-95' : ''}`}>
                <LockClosedIcon className="w-16 h-16 text-white" />
            </div>
            <p className={`mt-6 text-pink-100 text-lg tracking-wider transition-opacity duration-300 ${mode === 'loading' ? 'opacity-0' : 'opacity-100'}`}>
                Tap to Unlock
            </p>
        </div>
      ) : (
        <>
          <div className="flex flex-col items-center my-12 h-24">
            <div className="flex items-center space-x-2">
                <LockClosedIcon className="w-5 h-5 text-pink-200" />
                <p className="text-pink-100">{getPromptText()}</p>
            </div>
            <div className={`flex space-x-4 mt-4 transition-transform duration-300 ${error ? 'animate-shake' : ''}`}>
              {pinDots}
            </div>
            {error && <p className="text-white text-sm mt-4 text-center absolute top-1/2 translate-y-10">{error}</p>}
          </div>
          
          <div className="grid grid-cols-3 gap-6 w-full max-w-xs">
            {numpadKeys.map((key) => (
              <button
                key={key}
                onClick={() => key === '⌫' ? handleDelete() : (key !== '' && handlePinChange(key))}
                disabled={key === ''}
                className={`flex items-center justify-center text-3xl font-light rounded-full aspect-square transition-colors duration-200
                ${key !== '' ? 'bg-white/20 hover:bg-white/30 active:bg-white/40' : 'bg-transparent'}`}
              >
                {key}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Simple shake animation
const style = document.createElement('style');
style.innerHTML = `
@keyframes shake {
  10%, 90% { transform: translateX(-1px); }
  20%, 80% { transform: translateX(2px); }
  30%, 50%, 70% { transform: translateX(-4px); }
  40%, 60% { transform: translateX(4px); }
}
.animate-shake {
  animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
}
`;
document.head.appendChild(style);