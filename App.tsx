import React, { useState, useRef, useEffect } from 'react';
import { TripDetails, Message } from './types';
import { TripForm } from './components/TripForm';
import { ChatMessage } from './components/ChatMessage';
import { initializeChat, sendMessage } from './services/gemini';
import { Send, Compass, Plane } from 'lucide-react';

const App: React.FC = () => {
  const [details, setDetails] = useState<TripDetails>({
    destination: '',
    travelType: 'Solo',
    duration: 3,
    language: 'English',
  });

  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handlePlanTrip = async () => {
    if (!details.destination) return;
    
    setHasStarted(true);
    setIsLoading(true);
    setMessages([]); // Clear previous chat if any

    // Add initial user message mimicking the request
    const initialUserMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: `Plan a ${details.duration}-day ${details.travelType} trip to ${details.destination} in ${details.language}.`,
    };
    setMessages([initialUserMsg]);

    try {
      const responseText = await initializeChat(details);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "I encountered an error connecting to the travel database. Please check your connection or API key.",
        isError: true,
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userText = inputMessage.trim();
    setInputMessage('');
    setIsLoading(true);

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: userText,
    };
    setMessages(prev => [...prev, userMsg]);

    try {
      const responseText = await sendMessage(userText);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Sorry, I couldn't process that request right now.",
        isError: true,
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-50 overflow-hidden">
      
      {/* Sidebar / Configuration Panel */}
      <aside className="w-full md:w-96 bg-slate-50 flex flex-col border-r border-slate-200 z-20 h-auto max-h-[40vh] md:max-h-full md:h-full overflow-y-auto">
        <div className="p-6 sticky top-0 bg-slate-50 z-10 border-b border-slate-100 md:border-none">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Compass size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 tracking-tight">AI Tour Guide</h1>
              <p className="text-xs text-slate-500 font-medium">Your Personal Travel Consultant</p>
            </div>
          </div>
          <TripForm 
            details={details} 
            onChange={setDetails} 
            onSubmit={handlePlanTrip} 
            isLoading={isLoading && !hasStarted} // Only lock form if initial load
          />
        </div>
        
        {/* Decorative elements for desktop */}
        <div className="hidden md:flex flex-1 flex-col justify-end p-6 opacity-50">
           <div className="flex items-center justify-center gap-2 text-slate-400 text-sm">
             <Plane size={16} />
             <span>Explore the world with Gemini AI</span>
           </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative h-full bg-slate-100">
        {/* Chat Header (Mobile only mainly) */}
        <header className="md:hidden h-14 bg-white border-b border-slate-200 flex items-center px-4 justify-between shrink-0">
          <span className="font-semibold text-slate-700">Itinerary & Chat</span>
        </header>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth" id="chat-container">
          {!hasStarted ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
               <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mb-4">
                  <Compass size={48} className="text-slate-400" />
               </div>
               <p className="text-lg font-medium">Enter your details to start planning</p>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full pb-20">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              
              {isLoading && messages.length > 0 && messages[messages.length-1].role === 'user' && (
                <div className="flex items-center gap-2 text-slate-500 text-sm ml-2 animate-pulse">
                   <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                   <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                   <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                   <span>AI is thinking...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        {hasStarted && (
          <div className="p-4 bg-white border-t border-slate-200 shrink-0">
            <div className="max-w-3xl mx-auto w-full">
              <form onSubmit={handleSendMessage} className="relative flex items-center gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask for more details (e.g., 'Best vegetarian restaurants?')"
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm text-slate-700"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim() || isLoading}
                  className="absolute right-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors"
                >
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;