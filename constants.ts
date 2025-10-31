
import { User, Message } from './types';

export const ME: User = {
  id: 'user_me',
  name: 'Me',
  avatarUrl: 'https://picsum.photos/seed/me/100/100',
};

export const GIRLFRIEND: User = {
  id: 'user_gf',
  name: 'My Love ❤️',
  avatarUrl: 'https://picsum.photos/seed/her/100/100',
};

export const TOGETHER_SINCE = new Date('2021-10-27T10:00:00Z');

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    text: "Hey, thinking of you! Hope you're having a great day.",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    sender: ME,
    status: 'seen',
    type: 'text'
  },
  {
    id: 2,
    text: "I am now! Just seeing your message made me smile 😊",
    timestamp: new Date(Date.now() - 1000 * 60 * 4),
    sender: GIRLFRIEND,
    status: 'delivered',
    type: 'text'
  },
  {
    id: 3,
    text: "Remember this beautiful sunset? We have to go back soon.",
    timestamp: new Date(Date.now() - 1000 * 60 * 3),
    sender: ME,
    status: 'seen',
    type: 'image'
  },
  {
    id: 4,
    text: "How could I forget? It was magical. I promise we will.",
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
    sender: GIRLFRIEND,
    status: 'delivered',
    type: 'text'
  },
   {
    id: 5,
    text: "Can't wait to hear your voice.",
    timestamp: new Date(Date.now() - 1000 * 60 * 1),
    sender: ME,
    status: 'seen',
    type: 'voice'
  },
];

export const LOVE_QUOTES: string[] = [
  "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
  "If I know what love is, it is because of you.",
  "I love you not only for what you are, but for what I am when I am with you.",
  "You are my today and all of my tomorrows.",
  "To the world you may be one person, but to one person you are the world.",
  "I have found the one whom my soul loves.",
];
