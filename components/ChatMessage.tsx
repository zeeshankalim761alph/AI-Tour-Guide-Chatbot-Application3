import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';
import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-6 animate-fadeIn`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isUser ? 'bg-blue-600 text-white' : 'bg-teal-500 text-white'}`}>
        {isUser ? <User size={20} /> : <Bot size={20} />}
      </div>

      {/* Bubble */}
      <div className={`flex flex-col max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`px-5 py-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed overflow-hidden
          ${isUser 
            ? 'bg-blue-600 text-white rounded-tr-none' 
            : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
          } ${message.isError ? 'bg-red-50 border-red-200 text-red-800' : ''}`}>
          
          {isUser ? (
            <p>{message.text}</p>
          ) : (
            <div className="prose prose-sm md:prose-base max-w-none prose-headings:text-teal-700 prose-a:text-blue-600 prose-strong:text-slate-900">
              <ReactMarkdown>{message.text}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};