"use client";

import { useState, KeyboardEvent } from "react";
import dynamic from 'next/dynamic';
const CanvasWrapper = dynamic(() => import('@/components/CanvasWrapper'), { ssr: false });
import { CELESTIAL_BODIES } from "@/lib/planets";
import { askAstronomyAI } from "@/app/actions";
import { Search, Info, Send, Bot, X, Maximize, Play, Pause, FastForward, Navigation, Target } from "lucide-react";
import Markdown from "react-markdown";
import { motion, AnimatePresence } from "motion/react";

export default function CosmicGuide() {
  const [timeMultiplier, setTimeMultiplier] = useState(0.005);
  const [selectedBody, setSelectedBody] = useState<string | null>(null);
  const [showGrid, setShowGrid] = useState(true);
  
  // AI Assistant State
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [chatLog, setChatLog] = useState<{role: 'user' | 'assistant', content: string}[]>([{
      role: 'assistant',
      content: "Greetings, explorer. I am your cosmic guide. Ask me anything about the universe, or select a celestial body to focus our discussion."
  }]);
  const [chatInput, setChatInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const activePlanet = CELESTIAL_BODIES.find(p => p.id === selectedBody);

  const handleAISubmit = async () => {
      if (!chatInput.trim()) return;
      
      const question = chatInput;
      setChatLog(prev => [...prev, { role: 'user', content: question }]);
      setChatInput("");
      setIsThinking(true);
      
      const { response, error } = await askAstronomyAI(question, selectedBody);
      
      setIsThinking(false);
      if (error) {
           setChatLog(prev => [...prev, { role: 'assistant', content: `**Error:** ${error}` }]);
      } else if (response) {
           setChatLog(prev => [...prev, { role: 'assistant', content: response }]);
      }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
          handleAISubmit();
      }
  };

  return (
    <div className="w-screen h-screen bg-[#020205] text-slate-100 font-sans flex flex-col overflow-hidden relative">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[100px]"></div>
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>

      {/* Top Navigation Bar */}
      <header className="h-16 flex items-center justify-between px-6 z-20 border-b border-white/5 bg-black/40">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 glow-cyan flex items-center justify-center">
              <Bot className="text-white w-4 h-4" />
            </div>
            <h1 className="text-xl font-light tracking-tight">COSMOS<span className="font-semibold text-cyan-400">CORE</span></h1>
          </div>
          <nav className="flex gap-6 text-sm font-medium text-slate-400 hidden md:flex">
            <a href="#" className="text-white border-b-2 border-cyan-400 pb-5 pt-5 mt-[-2px]">SOLAR SYSTEM</a>
            <a href="#" className="hover:text-white transition-colors">GALAXIES</a>
            <a href="#" className="hover:text-white transition-colors">NEBULAE</a>
            <a href="#" className="hover:text-white transition-colors">EXOPLANETS</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative z-50">
                <div className="glass px-4 py-1.5 rounded-full flex items-center gap-2">
                    <Search className="w-3 h-3 text-cyan-400" />
                    <input 
                        type="text" 
                        placeholder="SEARCH..." 
                        value={searchQuery}
                        onFocus={() => setIsSearchOpen(true)}
                        onBlur={() => setTimeout(() => setIsSearchOpen(false), 200)}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent border-none outline-none text-[10px] uppercase font-mono text-cyan-400 placeholder-cyan-400/50 w-24 focus:w-32 transition-all"
                    />
                </div>
                {/* Search Dropdown */}
                <AnimatePresence>
                    {isSearchOpen && searchQuery && (
                        <motion.div 
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="absolute top-full mt-2 right-0 w-64 glass border border-white/10 rounded-xl overflow-hidden shadow-2xl"
                        >
                            {CELESTIAL_BODIES.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map(p => (
                                <button 
                                    key={p.id}
                                    onClick={() => {
                                        setSelectedBody(p.id);
                                        setIsSearchOpen(false);
                                        setSearchQuery("");
                                    }}
                                    className="w-full text-left px-4 py-3 hover:bg-white/10 text-sm transition-colors border-b border-white/5 last:border-0"
                                >
                                    <span className="font-medium text-white block">{p.name}</span>
                                    <span className="text-white/40 text-[10px] uppercase font-mono">{p.type}</span>
                                </button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
          <div className="glass px-4 py-1.5 rounded-full flex items-center gap-3 hidden sm:flex">
            <span className="text-[10px] font-mono text-cyan-400">LAT: 34.0522° N</span>
            <span className="text-[10px] font-mono text-cyan-400">LON: 118.2437° W</span>
          </div>
          <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors">
             <Maximize className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </header>

      {/* Main Visualization Stage */}
      <main className="flex-1 relative flex items-center justify-center z-10">
        
        {/* 3D Canvas bounds */}
        <div className="absolute inset-0">
             <CanvasWrapper 
                timeMultiplier={timeMultiplier} 
                selectedContext={selectedBody} 
                onSelectPlanet={setSelectedBody} 
                showGrid={showGrid}
            />
        </div>

        {/* HUD Overlay: Left Navigation Rail */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 pointer-events-auto">
          <div className="glass p-3 rounded-xl flex flex-col gap-6">
            <button 
                onClick={() => setShowGrid(!showGrid)} 
                className={`p-2 rounded-lg transition-colors border ${showGrid ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' : 'hover:bg-white/10 text-slate-400 border-transparent'}`}
                title="Toggle Celestial Grid"
            >
               <Target className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-white/10 text-slate-400 rounded-lg transition-colors">
               <Navigation className="w-5 h-5" />
            </button>
            <button onClick={() => setSelectedBody('earth')} className="p-2 hover:bg-white/10 text-slate-400 rounded-lg transition-colors">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </button>
            <button className="p-2 hover:bg-white/10 text-slate-400 rounded-lg transition-colors">
                <Info className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* HUD Overlay: Right Info Panel */}
        <AnimatePresence>
            {activePlanet && (
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="absolute right-6 top-1/2 -translate-y-1/2 w-72 flex flex-col gap-4 z-10 pointer-events-auto"
                >
                <div className="glass p-6 rounded-2xl" style={{ borderLeft: `4px solid ${activePlanet.color}` }}>
                    <div className="flex justify-between items-start mb-1">
                        <h2 className="text-2xl font-light uppercase tracking-widest">{activePlanet.name}</h2>
                        <button onClick={() => setSelectedBody(null)} className="text-slate-500 hover:text-white transition-colors">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                    
                    <p className="text-xs text-slate-400 leading-relaxed mb-6 italic">{activePlanet.facts[0]}</p>
                    
                    <div className="grid grid-cols-2 gap-y-4 font-mono">
                    <div>
                        <p className="stat-label">Mass</p>
                        <p className="text-[11px] truncate mt-1">{activePlanet.mass}</p>
                    </div>
                    <div>
                        <p className="stat-label">Gravity</p>
                        <p className="text-[11px] mt-1">{activePlanet.gravity}</p>
                    </div>
                    <div>
                        <p className="stat-label">Temp</p>
                        <p className="text-[11px] mt-1" style={{ color: activePlanet.color }}>{activePlanet.temp}</p>
                    </div>
                    <div>
                        <p className="stat-label">Day Length</p>
                        <p className="text-[11px] mt-1">{activePlanet.dayLength}</p>
                    </div>
                    </div>

                    <button className="w-full mt-6 py-2 flex justify-center rounded-lg bg-white/5 border border-white/10 text-[10px] tracking-widest hover:bg-white/10 transition-all uppercase text-cyan-400">Launch Surface Probe</button>
                </div>

                {!isAIOpen && (
                    <button onClick={() => setIsAIOpen(true)} className="glass p-4 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-colors group cursor-pointer text-left w-full">
                        <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500/40 group-hover:glow-cyan transition-all shrink-0">
                            <Bot className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-slate-400 hover:text-cyan-400 transition-colors uppercase font-mono truncate">AI Guide Assistant</p>
                            <p className="text-[11px] truncate text-slate-300">Ask about {activePlanet.name}...</p>
                        </div>
                    </button>
                )}
                </motion.div>
            )}
        </AnimatePresence>

        {/* AI Assistant Chat Panel */}
        <AnimatePresence>
            {isAIOpen && (
                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="absolute right-6 top-24 bottom-28 w-80 flex flex-col z-20 pointer-events-auto"
                 >
                    <div className="glass flex flex-col h-full rounded-2xl overflow-hidden border border-cyan-500/30">
                        <div className="p-4 border-b border-white/5 bg-black/40 flex justify-between items-center shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500/40 glow-cyan">
                                    <Bot className="w-4 h-4 text-cyan-400" />
                                </div>
                                <div>
                                    <h3 className="font-medium text-xs font-mono uppercase text-cyan-400">A.I. Guide</h3>
                                    <p className="text-[9px] uppercase tracking-wider text-slate-500">Live Datastream</p>
                                </div>
                            </div>
                            <button onClick={() => setIsAIOpen(false)} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 transition-colors">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar flex flex-col pt-4">
                            {chatLog.map((log, idx) => (
                                <div key={idx} className={`flex ${log.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[90%] rounded-xl p-3 text-xs leading-relaxed ${
                                        log.role === 'user' 
                                        ? 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-100 rounded-tr-sm' 
                                        : 'bg-white/5 border border-white/5 text-slate-300 rounded-tl-sm'
                                    }`}>
                                        {log.role === 'assistant' ? (
                                            <div className="markdown-body">
                                                <Markdown>{log.content}</Markdown>
                                            </div>
                                        ) : (
                                            log.content
                                        )}
                                    </div>
                                </div>
                            ))}
                            {isThinking && (
                                    <div className="flex justify-start">
                                    <div className="bg-white/5 border border-white/5 text-slate-300 rounded-xl rounded-tl-sm p-4 text-xs flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <div className="w-1 h-1 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="w-1 h-1 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        <div className="p-3 bg-black/40 border-t border-white/5 shrink-0">
                            <div className="relative flex items-center">
                                <input 
                                    type="text" 
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Enter query..."
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-4 pr-10 py-3 text-[11px] focus:outline-none focus:border-cyan-500/50 transition-colors placeholder-white/30 font-mono text-cyan-100"
                                />
                                <button 
                                    onClick={handleAISubmit}
                                    disabled={isThinking || !chatInput.trim()}
                                    className="absolute right-2 p-1.5 bg-cyan-500/20 hover:bg-cyan-500/40 disabled:bg-transparent disabled:text-white/30 rounded-md transition-colors text-cyan-400 border border-transparent disabled:border-transparent hover:border-cyan-500/50"
                                >
                                    <Send className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>

      </main>

      {/* Bottom Control Bar */}
      <footer className="h-24 px-8 flex items-center justify-between z-20 bg-black/60 border-t border-white/5">
        <div className="flex flex-col gap-2 w-1/3 md:w-1/4">
          <div className="flex justify-between items-end">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Time Scale: {(timeMultiplier * 200).toFixed(0)}x</span>
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest hidden sm:inline-block">Real-time Tracking</span>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div 
                className="h-full bg-cyan-500 glow-cyan shadow-cyan-500/50 transition-all duration-300"
                style={{ width: `${Math.max(5, Math.min(100, (timeMultiplier / 0.02) * 100))}%` }}
            ></div>
          </div>
          <div className="flex gap-4 mt-1">
            <button onClick={() => setTimeMultiplier(0)} className={`text-[10px] font-mono hover:text-cyan-400 transition-colors ${timeMultiplier === 0 ? 'text-cyan-400' : 'text-slate-500'}`}>PAUSE</button>
            <button onClick={() => setTimeMultiplier(0.005)} className={`text-[10px] font-mono hover:text-cyan-400 transition-colors ${timeMultiplier === 0.005 ? 'text-cyan-400' : 'text-slate-500'}`}>PLAY</button>
            <button onClick={() => setTimeMultiplier(0.01)} className={`text-[10px] font-mono hover:text-cyan-400 transition-colors ${timeMultiplier === 0.01 ? 'text-cyan-400' : 'text-slate-500'}`}>2X</button>
            <button onClick={() => setTimeMultiplier(0.05)} className={`text-[10px] font-mono hover:text-cyan-400 transition-colors ${timeMultiplier === 0.05 ? 'text-cyan-400' : 'text-slate-500'}`}>10X</button>
          </div>
        </div>

        <div className="flex gap-2">
          <div className="glass px-6 py-3 rounded-full flex flex-col items-center border border-cyan-500/30 glow-cyan">
            <p className="text-[9px] text-cyan-400 font-mono tracking-[0.3em] mb-0.5">MISSION CLOCK</p>
            <p className="text-xl font-light font-mono leading-none tracking-tight hidden sm:block">2459821.500</p>
            <p className="text-sm font-light font-mono leading-none tracking-tight sm:hidden">2459821</p>
          </div>
        </div>

        <div className="w-1/3 md:w-1/4 flex justify-end gap-3 pointer-events-auto">
          {!isAIOpen && (
          <button 
            onClick={() => setIsAIOpen(true)}
            className="flex items-center justify-center glass w-10 h-10 rounded-xl hover:bg-white/10 transition-colors lg:hidden"
           >
            <Bot className="w-4 h-4 text-cyan-400" />
          </button>
          )}
          <button className="hidden lg:flex items-center gap-2 glass px-4 py-2 rounded-xl hover:bg-white/10 transition-colors">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-300">Live Feed</span>
          </button>
          <button className="bg-white text-black px-4 lg:px-5 py-2 rounded-xl text-[10px] font-mono font-semibold uppercase tracking-wider hover:bg-slate-200 transition-colors shrink-0">Guided Tour</button>
        </div>
      </footer>

      {/* Marker Labels (Active Planet focus label) */}
      <AnimatePresence>
        {activePlanet && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute top-[45%] left-[35%] pointer-events-none hidden lg:block"
            >
                <div className="flex flex-col items-start">
                <div className="w-[80px] h-[1px] bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
                <span className="text-[10px] font-mono bg-cyan-500 text-black px-1 mt-1 uppercase tracking-widest">{activePlanet.name} System</span>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
