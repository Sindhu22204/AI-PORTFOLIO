"use client";
import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { useState } from "react";

interface ISpeechRecognition {
  new (): {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    start: () => void;
    stop: () => void;
    onresult: (event: SpeechRecognitionEvent) => void;
    onerror: (event: { error: string }) => void;
    onend: () => void;
  };
}

declare global {
  interface Window {
    SpeechRecognition: ISpeechRecognition | undefined;
    webkitSpeechRecognition: ISpeechRecognition | undefined;
  }
}

interface SpeechRecognitionEvent extends Event {
  results: {
    [key: number]: {
      [key: number]: {
        transcript: string;
      };
    };
  };
}

// 1. Updated to accept onNavigate prop
export default function VoiceMic({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState("");

  // 2. AI Voice Synthesis Helper
  const speak = (text: string) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      // Stop any current speaking before starting new
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9; // Professional, slightly slower pace
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    const SpeechClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechClass) {
      alert("Voice features are not supported in this browser. Please use Chrome.");
      return;
    }

    const recognition = new SpeechClass();
    recognition.lang = 'en-US';
    recognition.start();
    setIsListening(true);

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      const command = transcript.toLowerCase();
      setLastCommand(command);
      setIsListening(false);

      // 3. Command Logic with Navigation & AI Feedback
      if (command.includes("project")) {
        speak("Opening project archives.");
        onNavigate("PROJECTS");
      } 
      else if (command.includes("experience") || command.includes("work")) {
        speak("Accessing professional history at LG Soft India.");
        onNavigate("EXPERIENCE");
      } 
      else if (command.includes("brief") || command.includes("about") || command.includes("home")) {
        speak("Returning to identity protocol.");
        onNavigate("BRIEF");
      }
      else if (command.includes("summary") || command.includes("detail")) {
        speak("Initializing full professional summary. Analyzing system data.");
        onNavigate("SUMMARY");
      }
      else {
        // Fallback for unrecognized commands
        speak("Command not recognized. Please ask for projects, experience, or a brief summary.");
      }
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative group">
        {/* Tooltip */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-72 p-4 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-xl text-xs text-zinc-400 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none text-center shadow-2xl">
          <p className="leading-relaxed">
            How can I help you today? Ask me about my <span className="text-white font-medium">projects</span>, 
            professional <span className="text-white font-medium">experience</span>, or request a 
            <span className="text-white font-medium"> brief summary</span>.
          </p>
        </div>

        <button
          onClick={startListening}
          className={`relative p-8 rounded-full border transition-all duration-700 ${
            isListening 
            ? "border-white scale-110 shadow-[0_0_40px_rgba(255,255,255,0.2)]" 
            : "border-zinc-800 hover:border-zinc-500"
          }`}
        >
          {isListening && (
            <motion.div 
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute inset-0 rounded-full bg-white/10"
            />
          )}
          <Mic className={isListening ? "text-white" : "text-zinc-600"} size={32} />
        </button>
      </div>

      {lastCommand && (
        <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.2em]">
          Detected: <span className="text-zinc-300">&quot;{lastCommand}&quot;</span>
        </p>
      )}
    </div>
  );
}