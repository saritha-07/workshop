import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, ListMusic, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/src/lib/utils';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const PLAYLIST: Track[] = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "Synth-AI Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/400/400"
  },
  {
    id: 2,
    title: "Electric Rain",
    artist: "Cyber-Soul Beta",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/cyber2/400/400"
  },
  {
    id: 3,
    title: "Digital Sunset",
    artist: "Vector-AI Gamma",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/tech3/400/400"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="w-full max-w-md bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-6 shadow-2xl">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="flex flex-col gap-6">
        {/* Album Art & Visualizer Overlay */}
        <div className="relative group aspect-square rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(139,92,246,0.1)]">
          <motion.img
            key={currentTrack.cover}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          {/* Simulated Visualizer Overlay */}
          <div className="absolute bottom-4 left-4 right-4 h-12 flex items-end gap-1 px-2">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: isPlaying ? [10, Math.random() * 40 + 10, 10] : 4
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.05
                }}
                className="flex-1 bg-cyan-400/60 rounded-t-full"
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex justify-between items-end">
          <div className="flex flex-col">
            <motion.h3 
              key={currentTrack.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-2xl font-bold text-white tracking-tight"
            >
              {currentTrack.title}
            </motion.h3>
            <motion.p 
              key={currentTrack.artist}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 0.6 }}
              className="text-white/60 font-mono text-sm uppercase tracking-widest"
            >
              {currentTrack.artist}
            </motion.p>
          </div>
          <div className="p-2 bg-white/5 rounded-full">
            <Music2 className="w-5 h-5 text-purple-400" />
          </div>
        </div>

        {/* Progress */}
        <div className="flex flex-col gap-2">
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={false}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
             <Volume2 className="w-4 h-4 text-white/40" />
             <input 
               type="range" 
               min="0" 
               max="1" 
               step="0.01" 
               value={volume}
               onChange={(e) => setVolume(parseFloat(e.target.value))}
               className="w-16 h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-cyan-400"
             />
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={handlePrev}
              className="text-white/60 hover:text-white transition-colors"
            >
              <SkipBack className="w-6 h-6 fill-current" />
            </button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={togglePlay}
              className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black shadow-lg shadow-white/10"
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 fill-current" />
              ) : (
                <Play className="w-7 h-7 fill-current translate-x-0.5" />
              )}
            </motion.button>
            <button 
              onClick={handleNext}
              className="text-white/60 hover:text-white transition-colors"
            >
              <SkipForward className="w-6 h-6 fill-current" />
            </button>
          </div>

          <button className="p-2 text-white/40 hover:text-white/80 transition-colors">
            <ListMusic className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
