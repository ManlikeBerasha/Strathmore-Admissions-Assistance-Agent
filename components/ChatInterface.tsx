
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Loader2, Sparkles } from 'lucide-react';
import { Message, Role } from '../types';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const LOGO_URL = "https://www.strathmore.edu/wp-content/themes/strathmore/images/logo.png";
  const CREST_URL = "https://www.strathmore.edu/wp-content/uploads/2021/08/logo-crest.png";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const cleanText = (text: string) => {
    return text.replace(/<data>.*?<\/data>/gs, '').trim();
  };

  return (
    <div className="flex flex-col h-full bg-slate-50/30">
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 md:p-12 space-y-10"
      >
        <div className="flex flex-col items-center mb-12">
            <div className="bg-white px-8 py-3 rounded-2xl border border-slate-200 shadow-sm text-[11px] font-black text-strathmore-maroon uppercase tracking-[0.2em] flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-strathmore-gold" />
                University Admissions Protocol Active
            </div>
            <p className="mt-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest italic">All conversations are recorded for academic evaluation</p>
        </div>

        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === Role.USER ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-6 duration-500`}
          >
            <div className={`flex gap-5 max-w-[85%] md:max-w-[80%] ${msg.role === Role.USER ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg border overflow-hidden transform transition-all hover:scale-110 ${
                msg.role === Role.USER 
                  ? 'bg-strathmore-maroon border-strathmore-maroon' 
                  : 'bg-white border-slate-200 p-2'
              }`}>
                {msg.role === Role.USER ? (
                    <User className="w-7 h-7 text-white" />
                ) : (
                    <img src={CREST_URL} alt="Strathmore" className="w-full h-full object-contain" onError={(e) => {
                      (e.target as HTMLImageElement).src = LOGO_URL;
                    }} />
                )}
              </div>
              <div className={`p-7 rounded-3xl shadow-md text-sm leading-relaxed relative ${
                msg.role === Role.USER 
                  ? 'bg-strathmore-maroon text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 rounded-tl-none border-l-4 border-l-strathmore-maroon border border-slate-100 academic-paper'
              }`}>
                <div className="whitespace-pre-wrap font-medium">
                  {cleanText(msg.text)}
                </div>
                <div className={`mt-6 pt-4 border-t flex items-center justify-between ${
                    msg.role === Role.USER ? 'border-white/10' : 'border-slate-50'
                }`}>
                    <span className={`text-[10px] font-black uppercase tracking-tighter ${
                        msg.role === Role.USER ? 'text-white/50' : 'text-slate-300'
                    }`}>
                        {msg.role === Role.USER ? 'Student Inquiry' : 'Admissions Unit Response'}
                    </span>
                    <span className={`text-[10px] ${
                        msg.role === Role.USER ? 'text-white/40' : 'text-slate-300'
                    }`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
                {msg.role === Role.MODEL && (
                    <div className="absolute top-0 right-0 p-3">
                        <div className="w-2 h-2 bg-strathmore-gold rounded-full opacity-50"></div>
                    </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-5">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-lg border border-slate-200 flex items-center justify-center p-2 overflow-hidden">
                <img src={CREST_URL} alt="Thinking" className="w-full h-full object-contain animate-pulse opacity-50 grayscale" />
              </div>
              <div className="p-7 bg-white border border-slate-100 border-l-4 border-l-strathmore-gold rounded-3xl rounded-tl-none shadow-md flex items-center gap-4">
                <div className="relative">
                  <Loader2 className="w-6 h-6 text-strathmore-maroon animate-spin" />
                  <div className="absolute inset-0 bg-strathmore-gold/20 blur-xl rounded-full"></div>
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-strathmore-maroon font-black uppercase tracking-[0.2em] block">Verification in progress</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Evaluating academic standards...</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-8 md:p-10 bg-white border-t border-slate-200 shadow-[0_-8px_40px_rgba(0,0,0,0.04)]">
        <form onSubmit={handleSubmit} className="max-w-5xl mx-auto flex gap-5">
          <div className="flex-1 relative group">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder="Type your qualification details here..."
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 focus:outline-none focus:ring-8 focus:ring-strathmore-maroon/5 focus:border-strathmore-maroon transition-all text-slate-700 disabled:opacity-50 text-base font-semibold placeholder:text-slate-300"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-2">
                <div className="h-2 w-2 bg-strathmore-maroon/20 rounded-full group-focus-within:bg-strathmore-maroon transition-colors"></div>
                <div className="h-2 w-2 bg-strathmore-gold/20 rounded-full group-focus-within:bg-strathmore-gold transition-colors"></div>
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-strathmore-maroon hover:bg-strathmore-maroonDark disabled:bg-slate-300 text-white px-10 rounded-2xl transition-all shadow-2xl shadow-strathmore-maroon/20 flex items-center gap-3 font-black uppercase tracking-widest text-xs active:scale-95"
          >
            <Send className="w-5 h-5" />
            <span className="hidden lg:block">Submit Inquiry</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
