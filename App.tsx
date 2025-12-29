
import React, { useState, useEffect, useRef } from 'react';
import { GeminiService } from './services/geminiService';
import { Role, Message, StudentProfile, GroundingSource } from './types';
import ChatInterface from './components/ChatInterface';
import AdmissionsDashboard from './components/AdmissionsDashboard';
import { BookOpen, UserCircle, Settings, ShieldCheck, ExternalLink, Menu } from 'lucide-react';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState<StudentProfile>({
    status: 'pending',
    completedSteps: []
  });
  
  const geminiServiceRef = useRef<GeminiService | null>(null);

  // Using reliable Strathmore brand assets
  const LOGO_URL = "https://www.strathmore.edu/wp-content/themes/strathmore/images/logo.png";
  const CREST_URL = "https://www.strathmore.edu/wp-content/uploads/2021/08/logo-crest.png";

  useEffect(() => {
    geminiServiceRef.current = new GeminiService();
    
    const startConversation = async () => {
      setIsLoading(true);
      try {
        const response = await geminiServiceRef.current!.sendMessage("Hello. Please start the Strathmore University admissions assistant protocol. Welcome the user officially with a high level of professionalism.");
        setMessages([{
          role: Role.MODEL,
          text: response.text || "",
          timestamp: new Date()
        }]);
      } catch (err) {
        console.error(err);
      }
      setIsLoading(false);
    };

    startConversation();
  }, []);

  const parseDataFromResponse = (text: string, groundingChunks?: any[]) => {
    const dataMatch = text.match(/<data>(.*?)<\/data>/s);
    let extractedData = {};
    
    if (dataMatch) {
      try {
        extractedData = JSON.parse(dataMatch[1]);
      } catch (e) {
        console.error("Failed to parse response data", e);
      }
    }

    const sources: GroundingSource[] = [];
    if (groundingChunks) {
        groundingChunks.forEach(chunk => {
            if (chunk.web) {
                sources.push({
                    title: chunk.web.title || 'Official Resource',
                    uri: chunk.web.uri
                });
            }
        });
    }

    setProfile(prev => ({ 
        ...prev, 
        ...extractedData, 
        sources: sources.length > 0 ? sources : prev.sources 
    }));
  };

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      role: Role.USER,
      text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      if (geminiServiceRef.current) {
        const response = await geminiServiceRef.current.sendMessage(text);
        const groundingMetadata = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        
        parseDataFromResponse(response.text || "", groundingMetadata);
        
        const modelMessage: Message = {
          role: Role.MODEL,
          text: response.text || "",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, modelMessage]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        role: Role.MODEL,
        text: "I encountered an error connecting to the portal. Please check your connection and try again.",
        timestamp: new Date()
      }]);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="flex h-screen bg-strathmore-cream text-slate-900 overflow-hidden font-sans">
      {/* Enhanced Sidebar with Larger Logo */}
      <aside className="hidden md:flex flex-col w-28 academic-gradient text-white items-center py-8 space-y-12 shadow-2xl z-20 border-r border-black/20">
        <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center p-3 shadow-2xl border border-white/20 transform hover:scale-105 transition-transform">
          <img 
            src={CREST_URL} 
            alt="Strathmore Crest" 
            className="w-full h-full object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).src = LOGO_URL;
            }}
          />
        </div>
        <nav className="flex-1 space-y-8 w-full flex flex-col items-center">
          <button className="p-4 bg-white/10 rounded-2xl text-strathmore-gold hover:bg-white/20 transition-all group relative">
            <BookOpen className="w-7 h-7" />
            <div className="absolute inset-y-0 -left-1 w-1 bg-strathmore-gold rounded-r-full"></div>
          </button>
          <button className="p-4 rounded-2xl text-white/40 hover:text-strathmore-gold hover:bg-white/5 transition-all group relative">
            <ShieldCheck className="w-7 h-7" />
          </button>
          <button className="p-4 rounded-2xl text-white/40 hover:text-strathmore-gold hover:bg-white/5 transition-all group relative">
            <UserCircle className="w-7 h-7" />
          </button>
        </nav>
        <button className="p-4 rounded-2xl text-white/40 hover:text-strathmore-gold hover:bg-white/5 transition-all group relative">
          <Settings className="w-7 h-7" />
        </button>
      </aside>

      <main className="flex-1 flex flex-col md:flex-row min-w-0 overflow-hidden">
        <section className="flex-1 flex flex-col min-w-0">
          <header className="h-24 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 shadow-sm relative z-10">
            <div className="flex items-center gap-6">
              <div className="md:hidden w-14 h-14 bg-white rounded-xl flex items-center justify-center p-1.5 border border-slate-100 shadow-sm">
                 <img src={CREST_URL} alt="Logo" className="w-full h-full object-contain" onError={(e) => {
                   (e.target as HTMLImageElement).src = LOGO_URL;
                 }} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-black text-strathmore-maroon tracking-tighter uppercase font-serif">Strathmore University</h1>
                    <span className="hidden sm:inline-block px-2.5 py-1 bg-strathmore-maroon/5 text-strathmore-maroon rounded-md text-[10px] font-black border border-strathmore-maroon/10">ADMISSIONS AI</span>
                </div>
                <div className="flex items-center gap-4">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Decision Support System</p>
                    <div className="h-1.5 w-1.5 bg-strathmore-gold rounded-full"></div>
                    <p className="text-[10px] text-emerald-600 flex items-center gap-1.5 font-black uppercase tracking-[0.15em]">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-sm shadow-emerald-200"></span>
                        Secure Session
                    </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex flex-col items-end mr-4">
                <span className="text-[10px] font-black text-slate-400 uppercase">Academic Year</span>
                <span className="text-sm font-bold text-strathmore-maroon">2024 / 2025</span>
              </div>
              <a 
                href="https://www.strathmore.edu" 
                target="_blank" 
                rel="noreferrer"
                className="hidden lg:flex items-center gap-2 text-xs font-black text-strathmore-maroon hover:bg-strathmore-maroon hover:text-white transition-all bg-strathmore-maroon/5 px-4 py-2.5 rounded-xl border border-strathmore-maroon/10"
              >
                VISIT SITE <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </header>
          
          <div className="flex-1 relative overflow-hidden bg-[#fafafa]">
            <ChatInterface 
              messages={messages} 
              onSendMessage={handleSendMessage} 
              isLoading={isLoading} 
            />
          </div>
        </section>

        <section className="hidden lg:block w-[420px] shrink-0 border-l border-slate-200 shadow-2xl z-0">
          <AdmissionsDashboard profile={profile} />
        </section>
      </main>
    </div>
  );
};

export default App;
