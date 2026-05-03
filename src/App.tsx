import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'framer-motion';
import { Github, Music, Gamepad2, Info } from 'lucide-react';

export default function App() {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden selection:bg-cyan-500/30">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 neon-grid pointer-events-none" />
      <div className="scanline" />
      
      {/* Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 px-8 py-6 flex items-center justify-between border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <Gamepad2 className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter uppercase italic">Neon Synth</h1>
            <p className="text-[10px] font-mono text-white/40 tracking-[0.3em] uppercase">Vortex Edition</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono tracking-widest text-white/40 uppercase">
          <a href="#" className="hover:text-cyan-400 transition-colors">Arcade</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Beats</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Leaderboard</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 text-white/40 hover:text-white transition-colors">
            <Info className="w-5 h-5" />
          </button>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
            <span className="text-[10px] font-mono text-white/60">SYSTEM ONLINE</span>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr,400px] gap-12 items-start">
          
          {/* Game Section */}
          <section className="flex flex-col items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              <div className="mb-8 text-center lg:text-left">
                <h2 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter mb-2">
                  Hyper <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Snake</span>
                </h2>
                <p className="text-white/40 font-mono text-xs uppercase tracking-widest leading-relaxed">
                  Navigate the digital grid. Absorb energy cores. <br className="hidden md:block" /> Conquer the retro-future.
                </p>
              </div>

              <SnakeGame />
            </motion.div>
          </section>

          {/* Music Section */}
          <section className="flex flex-col gap-8 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4 px-1">
                <Music className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">Atmosphere Control</span>
              </div>
              <MusicPlayer />
            </motion.div>

            {/* Sub-Card: Controls Legend */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
            >
              <h3 className="text-[11px] font-mono text-white/40 uppercase tracking-widest mb-4">Tactical Input</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Movement', keys: 'WASD / ARROWS' },
                  { label: 'Pause', keys: 'SPACE' },
                  { label: 'Skip Track', keys: 'CMND + →' },
                  { label: 'Reset', keys: 'R' }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <span className="text-[9px] text-white/30 uppercase">{item.label}</span>
                    <span className="text-xs font-mono text-cyan-400">{item.keys}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

        </div>
      </div>

      {/* Footer Decoration */}
      <footer className="absolute bottom-4 left-0 right-0 px-8 flex justify-between items-center z-10 pointer-events-none">
        <div className="text-[9px] font-mono text-white/20 uppercase tracking-[.5em]">0x7F - 2026 NEON SYNTH INC</div>
        <div className="flex gap-4">
           <div className="w-1 h-1 bg-white/20 rounded-full" />
           <div className="w-1 h-1 bg-white/20 rounded-full" />
           <div className="w-1 h-1 bg-white/20 rounded-full" />
        </div>
      </footer>
    </main>
  );
}
