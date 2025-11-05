import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { SparklesIcon, SendIcon, BrainIcon } from './icons';

interface AICoachProps {
  messages: ChatMessage[];
  onSendMessage: (message: string, isThinkingMode: boolean) => void;
  isLoading: boolean;
}

export const AICoach: React.FC<AICoachProps> = ({ messages, onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const [isThinkingMode, setIsThinkingMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input, isThinkingMode);
      setInput('');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg flex flex-col h-[calc(100vh-250px)] lg:h-auto lg:min-h-[500px]">
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <SparklesIcon className="w-6 h-6 text-teal-500" />
            <h2 className="text-xl font-bold text-slate-700">AI Coach</h2>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`text-sm font-medium ${isThinkingMode ? 'text-purple-600' : 'text-slate-500'}`}>Deep Thought</span>
            <button
              onClick={() => setIsThinkingMode(!isThinkingMode)}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                isThinkingMode ? 'bg-purple-600' : 'bg-slate-200'
              }`}
              aria-pressed={isThinkingMode}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  isThinkingMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-xs md:max-w-md lg:max-w-xs xl:max-w-md p-3 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-teal-500 text-white rounded-br-lg'
                  : 'bg-slate-100 text-slate-700 rounded-bl-lg'
              }`}
            >
              <p className="text-sm" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }}></p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-slate-100 text-slate-700 p-3 rounded-2xl rounded-bl-lg">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse delay-0"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse delay-200"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse delay-400"></div>
                </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSend} className="p-4 border-t border-slate-200 flex items-center space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isThinkingMode ? "Ask a complex question..." : "Ask your coach..."}
          className="flex-1 w-full px-4 py-2 bg-slate-100 border border-transparent rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-teal-500 text-white p-2.5 rounded-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors disabled:bg-teal-300 disabled:cursor-not-allowed"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};