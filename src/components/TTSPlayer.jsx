import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2, VolumeX, RotateCcw } from "lucide-react";

const languageMap = {
  English: "en-IN",
  Hindi: "hi-IN",
  Bengali: "bn-IN",
  Tamil: "ta-IN",
  Telugu: "te-IN",
  Marathi: "mr-IN",
  Gujarati: "gu-IN",
  Kannada: "kn-IN",
  Malayalam: "ml-IN",
  Punjabi: "pa-IN",
};

const TTSPlayer = ({ text, title, description, language = "English", autoPlay = false, audioUrl = null, onStateChange = null }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  
  const utteranceRef = useRef(null);
  const audioRef = useRef(null);

  // Fallback TTS Setup
  const setupSpeechSynthesis = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    const langCode = languageMap[language] || "en-US";
    utterance.lang = langCode;
    utterance.volume = volume;
    
    const setVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const preferredVoice = voices.find(v => v.lang.startsWith(langCode.split('-')[0])) || 
                               voices.find(v => v.lang.startsWith('en'));
        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }
      }
    };

    setVoice();
    window.speechSynthesis.onvoiceschanged = setVoice;

    // Estimate duration based on text length and speed (rough approx)
    const estimatedDuration = text.split(" ").length / (2 * playbackRate); 
    setDuration(estimatedDuration);

    utterance.onstart = () => { setIsPlaying(true); setIsPaused(false); if (onStateChange) onStateChange(true); };
    utterance.onend = () => { setIsPlaying(false); setIsPaused(false); if (onStateChange) onStateChange(false); };
    utterance.onpause = () => { setIsPaused(true); setIsPlaying(false); if (onStateChange) onStateChange(false); };
    utterance.onresume = () => { setIsPlaying(true); setIsPaused(false); if (onStateChange) onStateChange(true); };
    utterance.onerror = (e) => {
      console.error("Speech Synthesis Error:", e);
      setIsPlaying(false);
      setIsPaused(false);
      if (onStateChange) onStateChange(false);
    };

    utteranceRef.current = utterance;
    return utterance;
  };

  useEffect(() => {
    // Cleanup previous instances
    window.speechSynthesis.cancel();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
    }

    if (audioUrl && audioUrl !== "tts_ready") {
      // Use generated audio blob
      const audio = new Audio(audioUrl);
      audio.volume = volume;
      audio.onloadedmetadata = () => {
        setDuration(audio.duration);
      };
      
      audio.onplay = () => { setIsPlaying(true); setIsPaused(false); };
      audio.onpause = () => { 
        if (audio.currentTime !== audio.duration) {
          setIsPaused(true); 
          setIsPlaying(false);
        }
      };
      audio.ontimeupdate = () => {
        setCurrentTime(audio.currentTime);
        if (onStateChange) {
          onStateChange({
            isPlaying: !audio.paused,
            currentTime: audio.currentTime,
            duration: audio.duration
          });
        }
      };
      audio.onended = () => { setIsPlaying(false); setIsPaused(false); setCurrentTime(0); };
      audio.onerror = (e) => {
        console.error("Audio Playback Error:", e);
        setIsPlaying(false);
        setIsPaused(false);
        if (onStateChange) onStateChange(false);
        // Fallback to TTS if audio fails
        setupSpeechSynthesis();
      };
      
      audioRef.current = audio;

      if (autoPlay) {
        audio.play().catch(e => {
          console.error("Autoplay blocked:", e);
          setIsPlaying(false);
        });
      }
    } else if (text) {
      // Fallback to browser TTS
      const utterance = setupSpeechSynthesis();
      if (autoPlay) {
        window.speechSynthesis.speak(utterance);
      }
    }

    return () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.onvoiceschanged = null;
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [text, language, audioUrl]);

  const togglePlayPause = () => {
    if (audioRef.current && audioUrl && audioUrl !== "tts_ready") {
      // Audio element
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
    } else {
      // Speech synthesis
      if (isPlaying) {
        window.speechSynthesis.pause();
      } else if (isPaused) {
        window.speechSynthesis.resume();
      } else {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utteranceRef.current);
      }
    }
  };

  const stop = () => {
    if (audioRef.current && audioUrl && audioUrl !== "tts_ready") {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    } else {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentTime(0);
  };

  const replay = () => {
    if (audioRef.current && audioUrl && audioUrl !== "tts_ready") {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(console.error);
      setIsPlaying(true);
      setIsPaused(false);
    } else {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utteranceRef.current);
      setIsPlaying(true);
      setIsPaused(false);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value) / 100;
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : newVolume;
    }
    if (utteranceRef.current) {
      utteranceRef.current.volume = isMuted ? 0 : newVolume;
    }
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (audioRef.current) {
      audioRef.current.volume = newMuted ? 0 : volume;
    }
    if (utteranceRef.current) {
      utteranceRef.current.volume = newMuted ? 0 : volume;
    }
  };

  const toggleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5, 2];
    const currentIndex = speeds.indexOf(playbackRate);
    const nextSpeed = speeds[(currentIndex + 1) % speeds.length];
    
    setPlaybackRate(nextSpeed);
    
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
    if (utteranceRef.current) {
      utteranceRef.current.rate = nextSpeed;
      // Restart utterance to apply new rate
      if (isPlaying) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utteranceRef.current);
      }
    }
  };

  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current && audioUrl && audioUrl !== "tts_ready") {
      audioRef.current.currentTime = newTime;
    }
  };

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds) || !isFinite(timeInSeconds)) return "00:00";
    const m = Math.floor(timeInSeconds / 60).toString().padStart(2, '0');
    const s = Math.floor(timeInSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Ensure duration is safe
  const safeDuration = (duration && isFinite(duration)) ? duration : 0;
  // Fallback to text synthesis estimation update if using browser TTS
  useEffect(() => {
    if (isPlaying && (!audioUrl || audioUrl === "tts_ready") && safeDuration > 0) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + 1;
          return next > safeDuration ? safeDuration : next;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, audioUrl, safeDuration]);

  return (
    <div className="w-full mt-8 bg-[#0a0a14]/90 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      
      {/* Left: Play Controls */}
      <div className="flex items-center gap-4 shrink-0">
        <div className="relative group/play">
          {isPlaying && (
            <div className="absolute inset-0 bg-amber-500 rounded-full blur-[15px] opacity-40 animate-pulse -z-10"></div>
          )}
          <button
            onClick={togglePlayPause}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
              isPlaying 
                ? "bg-amber-600 text-white shadow-[0_0_20px_rgba(217,119,6,0.5)]" 
                : "bg-gradient-to-br from-amber-400 to-amber-600 text-[#05050a] shadow-lg hover:scale-105"
            }`}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
        </div>
        
        <button
          onClick={replay}
          className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-amber-500/70 hover:text-amber-400 transition-all border border-white/5 hover:border-amber-500/30 shadow-inner"
          title="Restart"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Middle: Progress and Info */}
      <div className="flex-1 w-full flex flex-col gap-2 relative">
        <div className="flex items-end justify-between w-full mb-1">
          <div className="flex flex-col">
            <span className="text-[10px] md:text-xs font-black tracking-[0.2em] text-indigo-300 uppercase">AI Voice</span>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.1em] text-white/50 uppercase">Narration</span>
            <span className="text-[10px] md:text-xs font-semibold tracking-widest text-amber-500 uppercase">({language})</span>
          </div>
          
          <div className="flex flex-col items-end justify-end">
            <span className="text-xs md:text-sm font-mono tracking-wider text-amber-100/90">{formatTime(currentTime)} <span className="text-white/30 mx-1">/</span></span>
            <span className="text-[10px] md:text-xs font-mono tracking-wider text-white/40">{formatTime(safeDuration)}</span>
          </div>
        </div>

        {/* Progress Slider */}
        <div className="relative w-full h-2 group/slider flex items-center">
          <input
            type="range"
            min="0"
            max={safeDuration || 100}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            disabled={(!audioUrl || audioUrl === "tts_ready")}
            className={`absolute z-20 w-full h-full opacity-0 ${(!audioUrl || audioUrl === "tts_ready") ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          />
          {/* Custom Track */}
          <div className="absolute w-full h-1.5 bg-white/5 rounded-full overflow-hidden shadow-inner">
            <div 
              className={`h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-100 ease-linear ${isPlaying ? 'shadow-[0_0_10px_rgba(245,158,11,0.5)]' : ''}`}
              style={{ width: `${safeDuration ? (currentTime / safeDuration) * 100 : 0}%` }}
            ></div>
          </div>
          {/* Thumb Indicator */}
          <div 
            className="absolute h-3 w-3 bg-amber-400 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.8)] pointer-events-none transition-all duration-100 z-10 opacity-0 group-hover/slider:opacity-100"
            style={{ left: `calc(${safeDuration ? (currentTime / safeDuration) * 100 : 0}% - 6px)` }}
          ></div>
        </div>
      </div>

      {/* Right: Volume & Speed Controls */}
      <div className="flex items-center gap-3 shrink-0 bg-white/5 py-2 px-4 rounded-full border border-white/5">
        <button
          onClick={toggleMute}
          className="text-amber-500/70 hover:text-amber-400 transition-colors"
        >
          {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <input
          type="range"
          min="0"
          max="100"
          value={isMuted ? 0 : volume * 100}
          onChange={handleVolumeChange}
          className="w-16 md:w-20 accent-amber-500 h-1.5 bg-black/40 rounded-full appearance-none cursor-pointer border border-white/5"
        />

        <div className="w-px h-6 bg-white/10 mx-1"></div>

        <button
          onClick={toggleSpeed}
          className="min-w-[36px] h-8 rounded-lg bg-black/40 hover:bg-amber-500/20 flex items-center justify-center text-amber-500 text-xs font-bold font-mono tracking-wider transition-all border border-white/5 hover:border-amber-500/30"
          title="Playback Speed"
        >
          {playbackRate}x
        </button>
      </div>

    </div>
  );
};

export default TTSPlayer;
