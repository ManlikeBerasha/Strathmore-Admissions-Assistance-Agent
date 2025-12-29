
import React, { useState } from 'react';
import { User, CheckCircle, AlertCircle, HelpCircle, Globe, Award, GraduationCap, MapPin, ClipboardList, BookOpen, Send, X, Calendar, Info, Link as LinkIcon, ExternalLink, ShieldCheck } from 'lucide-react';
import { StudentProfile, AdmissionRule } from '../types';
import { ADMISSION_RULES } from '../constants';

interface DashboardProps {
  profile: StudentProfile;
}

const AdmissionsDashboard: React.FC<DashboardProps> = ({ profile }) => {
  const [isEscalating, setIsEscalating] = useState(false);
  const [isSent, setIsSent] = useState(false);
  
  const LOGO_URL = "https://www.strathmore.edu/wp-content/themes/strathmore/images/logo.png";
  const CREST_URL = "https://www.strathmore.edu/wp-content/uploads/2021/08/logo-crest.png";

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'qualified': return 'text-emerald-700 bg-emerald-50 border-emerald-200 shadow-sm';
      case 'borderline': return 'text-amber-700 bg-amber-50 border-amber-200 shadow-sm';
      case 'ineligible': return 'text-rose-700 bg-rose-50 border-rose-200 shadow-sm';
      default: return 'text-slate-600 bg-slate-50 border-slate-200 shadow-sm';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'qualified': return <CheckCircle className="w-6 h-6" />;
      case 'borderline': return <AlertCircle className="w-6 h-6" />;
      case 'ineligible': return <AlertCircle className="w-6 h-6" />;
      default: return <HelpCircle className="w-6 h-6" />;
    }
  };

  const handleEscalation = () => {
    setIsEscalating(false);
    setIsSent(true);
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-slate-200 p-10 space-y-10 overflow-y-auto relative scroll-smooth shadow-inner">
      {/* Dashboard Header with Large Logo */}
      <div className="flex flex-col items-center gap-6 mb-2">
        <div className="w-32 h-32 bg-white rounded-3xl p-4 border border-slate-100 official-seal-shadow transform hover:rotate-3 transition-transform">
           <img src={CREST_URL} alt="Strathmore Logo" className="w-full h-full object-contain" onError={(e) => {
              (e.target as HTMLImageElement).src = LOGO_URL;
           }} />
        </div>
        <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-strathmore-maroon uppercase tracking-tighter font-serif">Applicant Portal</h2>
            <div className="px-5 py-1.5 bg-strathmore-maroon text-white rounded-full border border-strathmore-maroon shadow-lg inline-block">
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Cycle: 2024 Intake</span>
            </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-5">
          {/* Identity Section */}
          <div className="p-7 rounded-3xl border border-slate-100 bg-[#fafafa] shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-strathmore-maroon/5 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-110"></div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] block mb-4">Official Candidate Name</label>
            <div className="flex items-center gap-5 relative z-10">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center border border-slate-200 shadow-lg text-strathmore-maroon">
                    <User className="w-8 h-8" />
                </div>
                <p className="text-2xl font-black text-slate-800 tracking-tighter">{profile.name || "Awaiting submission..."}</p>
            </div>
          </div>

          {/* Demographic Grid */}
          <div className="grid grid-cols-2 gap-5">
            <div className="p-5 rounded-3xl border border-slate-100 bg-[#fafafa] shadow-sm hover:border-strathmore-gold transition-colors">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Residency Status</label>
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${profile.isInternational ? 'bg-blue-50' : 'bg-emerald-50'}`}>
                    <Globe className={`w-5 h-5 ${profile.isInternational ? 'text-blue-500' : 'text-emerald-500'}`} />
                </div>
                <p className="text-xs font-black text-slate-800 uppercase tracking-tight">
                    {profile.isInternational === undefined ? 'Pending' : (profile.isInternational ? 'International' : 'Domestic')}
                </p>
              </div>
            </div>
            <div className="p-5 rounded-3xl border border-slate-100 bg-[#fafafa] shadow-sm hover:border-strathmore-gold transition-colors">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Academic Origin</label>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-50 rounded-lg">
                    <MapPin className="w-5 h-5 text-strathmore-maroon" />
                </div>
                <p className="text-xs font-black text-slate-800 uppercase tracking-tight truncate max-w-full">
                    {profile.countryOfQualification || "Pending"}
                </p>
              </div>
            </div>
          </div>

          {/* Qualifications */}
          <div className="p-7 rounded-3xl border border-slate-100 bg-[#fafafa] shadow-sm space-y-6">
             <div className="flex justify-between items-start">
                <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-strathmore-maroon" /> Prior Academic Path
                    </label>
                    <p className="text-base font-black text-slate-800">{profile.highestQualification || "Entry awaited..."}</p>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-sm">
                    <ShieldCheck className="w-5 h-5 text-strathmore-gold" />
                </div>
             </div>
             <div className="pt-5 border-t border-slate-200/50">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-3">
                  <ClipboardList className="w-4 h-4 text-strathmore-maroon" /> Evaluated Results
                </label>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-inner">
                    <p className="text-sm font-bold text-slate-700 italic">"{profile.gradesObtained || "Pending evaluation of transcripts"}"</p>
                </div>
             </div>
          </div>

          {/* Program Choice */}
          <div className="p-7 rounded-3xl border border-strathmore-gold/30 bg-strathmore-maroon text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute bottom-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                <BookOpen className="w-24 h-24" />
            </div>
            <label className="text-[10px] font-black text-strathmore-gold uppercase tracking-[0.25em] flex items-center gap-2 mb-3">
              <Award className="w-4 h-4" /> Academic Ambition
            </label>
            <p className="text-xl font-black tracking-tighter leading-tight uppercase font-serif">
                {profile.intendedProgram || "Selection in progress"}
            </p>
          </div>

          {/* Verdict Badge */}
          <div className={`p-6 rounded-3xl border-2 flex items-center justify-between gap-5 transition-all duration-500 shadow-lg ${getStatusColor(profile.status)}`}>
            <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-2xl shadow-sm">
                    {getStatusIcon(profile.status)}
                </div>
                <div>
                    <span className="font-black uppercase text-[10px] tracking-widest block opacity-70">Review Status</span>
                    <span className="font-black text-lg uppercase tracking-tight">{profile.status}</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sources grounding */}
      {profile.sources && profile.sources.length > 0 && (
        <div className="animate-in fade-in slide-in-from-right-8 duration-700">
           <h3 className="font-black text-slate-400 uppercase text-[10px] tracking-[0.3em] flex items-center gap-2 mb-5">
              Reference Standards
            </h3>
            <div className="grid gap-3">
                {profile.sources.map((source, idx) => (
                    <a 
                        key={idx} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:border-strathmore-maroon hover:bg-white hover:shadow-xl transition-all group"
                    >
                        <div className="flex items-center gap-4 overflow-hidden">
                            <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-sm group-hover:bg-strathmore-maroon group-hover:text-white transition-colors">
                                <LinkIcon className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-black text-slate-600 truncate uppercase tracking-tight group-hover:text-strathmore-maroon">{source.title}</span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-strathmore-gold" />
                    </a>
                ))}
            </div>
        </div>
      )}

      {/* Interview section */}
      {profile.status === 'qualified' && (
        <div className="animate-in fade-in slide-in-from-top-10 duration-700">
          <div className="bg-emerald-600 rounded-3xl p-8 space-y-6 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-20">
                <img src={CREST_URL} alt="Crest" className="w-40 h-40" />
            </div>
            <h3 className="font-black text-white flex items-center gap-3 uppercase text-xs tracking-[0.25em] relative z-10">
              <Calendar className="w-6 h-6 text-strathmore-gold" />
              Evaluation Schedule
            </h3>
            
            <div className="bg-white rounded-2xl p-6 space-y-6 shadow-xl relative z-10">
                <div className="flex items-start gap-5">
                    <div className="bg-strathmore-maroon p-3.5 rounded-2xl shadow-xl">
                        <Calendar className="w-7 h-7 text-white" />
                    </div>
                    <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reserved Date</label>
                        <p className="text-lg font-black text-strathmore-maroon mt-1">{profile.interviewDate || "Pending confirmation"}</p>
                    </div>
                </div>
                
                {profile.interviewAdvice && (
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                    <div className="flex items-center gap-2 text-[10px] font-black text-strathmore-maroon uppercase tracking-widest">
                    <Info className="w-5 h-5 text-strathmore-gold" />
                    Professional Guidance
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-bold italic">
                    {profile.interviewAdvice}
                    </p>
                </div>
                )}
            </div>
          </div>
        </div>
      )}

      {/* Rules list */}
      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="font-black text-slate-400 uppercase text-[10px] tracking-[0.3em] flex items-center gap-3">
          Academic Statutes
        </h3>
        <ul className="space-y-4">
          {ADMISSION_RULES.map((rule: AdmissionRule) => (
            <li key={rule.id} className="text-sm p-5 rounded-2xl bg-white border border-slate-100 hover:border-strathmore-maroon/30 transition-all group hover:shadow-lg">
              <span className="font-black block text-strathmore-maroon mb-2 text-xs uppercase tracking-widest group-hover:translate-x-1 transition-transform">{rule.criterion}</span>
              <span className="text-slate-500 text-[11px] leading-relaxed font-bold uppercase tracking-tight">{rule.requirement}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Borderline escalation */}
      {profile.status === 'borderline' && (
        <div className="mt-auto pt-8">
          {!isSent ? (
            <div className="p-8 bg-strathmore-cream border border-strathmore-gold/20 rounded-3xl shadow-2xl space-y-6">
              {!isEscalating ? (
                <>
                  <div className="flex gap-5">
                    <AlertCircle className="w-8 h-8 text-strathmore-maroon shrink-0" />
                    <p className="text-xs text-slate-800 font-bold leading-relaxed uppercase tracking-tight">
                        Your application requires specialized council oversight. Professional escalation is recommended.
                    </p>
                  </div>
                  <button 
                    onClick={() => setIsEscalating(true)}
                    className="w-full py-5 bg-strathmore-maroon hover:bg-strathmore-maroonDark text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 shadow-2xl shadow-strathmore-maroon/30 active:scale-95"
                  >
                    <Send className="w-5 h-5" />
                    Lodge Review Request
                  </button>
                </>
              ) : (
                <div className="animate-in fade-in zoom-in-95 duration-500">
                  <h4 className="text-[10px] font-black text-strathmore-maroon uppercase tracking-[0.3em] mb-3 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-strathmore-gold" />
                    Formal Confirmation
                  </h4>
                  <p className="text-[10px] text-slate-500 mb-8 leading-relaxed font-black uppercase tracking-widest">
                    Confirm transmission of digital dossier to the Senior Admissions Council.
                  </p>
                  <div className="flex gap-3">
                    <button 
                      onClick={handleEscalation}
                      className="flex-1 py-4 bg-strathmore-maroon hover:bg-strathmore-maroonDark text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-strathmore-maroon/20"
                    >
                      Authorize
                    </button>
                    <button 
                      onClick={() => setIsEscalating(false)}
                      className="px-6 py-4 bg-white border-2 border-slate-100 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center gap-3"
                    >
                      <X className="w-4 h-4" />
                      Abort
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 bg-emerald-50 border-2 border-emerald-200 rounded-3xl flex flex-col items-center text-center gap-5 animate-in slide-in-from-bottom-10 duration-700 shadow-2xl shadow-emerald-900/10">
              <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/40">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-black text-emerald-900 uppercase tracking-[0.2em]">Dossier Transmitted</p>
                <p className="text-[10px] text-emerald-700/80 leading-relaxed font-black uppercase tracking-widest">
                  Council review pending. Business response SLA: 24-48 hours.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
      
      <div className="mt-12 text-center border-t border-slate-50 pt-10 pb-6">
        <p className="text-[10px] text-strathmore-maroon font-black uppercase tracking-[0.5em] opacity-30">
          Ut Omnes Unum Sint
        </p>
      </div>
    </div>
  );
};

export default AdmissionsDashboard;
