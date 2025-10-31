
export interface User {
  id: string;
  name: string;
  avatarUrl: string;
}

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'seen';
export type MessageType = 'text' | 'image' | 'voice' | 'promise';

export interface Message {
  id: number;
  text: string;
  timestamp: Date;
  sender: User;
  status: MessageStatus;
  type: MessageType;
}
