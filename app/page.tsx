"use client";

import Background from "@/components/BackgroundUnits";
import VoiceMic from "@/components/oiceMic"; // Keeping your filename as is
import Sidebar from "@/components/Sidebar";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  // 1. This state keeps track of what the user is looking at
  const [activeSection, setActiveSection] = useState("HOME");

  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-zinc-500 overflow-hidden">
      
      <Background />

      {/* 2. We pass the state changer to the Sidebar */}
      <Sidebar onNavigate={setActiveSection}/>

      {/* Profile Picture */}
      <div className="absolute top-10 right-10 z-20">
        <div className="relative rounded-full border border-zinc-500 p-1 bg-zinc-900/40 backdrop-blur-sm overflow-hidden">
          <Image
            src="/Sindhu.png" 
            alt="Profile"
            width={180}
            height={180}
            className="rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-700 p-1"
          />
        </div>
      </div>
      
      <div className="relative z-10 flex h-screen flex-col items-center justify-center pl-[70px] bg-transparent">
        
        {/* 3. Logic Switch: Only show the Mic if activeSection is "HOME" */}
        {activeSection === "HOME" && (
          <div className="space-y-12 text-center">
            <header className="space-y-2">
              <h2 className="text-zinc-700 font-mono text-[10px] tracking-[0.8em] uppercase">
                System Interface v1.0
              </h2>
              <h1 className="text-3xl font-extralight tracking-tighter text-zinc-200">
                Awaiting Voice Input
              </h1>
            </header>
            <VoiceMic onNavigate={setActiveSection} />
          </div>
        )}

        {/* 4. Show Brief Content */}
        {activeSection === "BRIEF" && (
          <div className="max-w-2xl px-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <h2 className="text-zinc-500 font-mono text-[10px] tracking-[0.8em] uppercase mb-4">
              Identity Protocol
            </h2>
            <h1 className="text-5xl font-extralight tracking-tighter mb-8">About Me</h1>
            <p className="text-zinc-400 leading-relaxed font-light text-lg">
              I am a <span className="text-white">QA Test Engineer</span> with a deep passion for 
              building seamless digital experiences. With a background in Information Technology, 
              I specialize in ensuring software quality while transitioning into the world of 
              <span className="text-white"> Full-Stack Development</span>.
            </p>
            <button 
              onClick={() => setActiveSection("HOME")}
              className="mt-10 px-6 py-2 border border-zinc-800 text-zinc-500 hover:text-white hover:border-white transition-all text-xs font-mono uppercase tracking-widest"
            >
              Back to Interface
            </button>
          </div>
        )}

        {/* 5. Placeholder for Projects (We will build this next) */}
        {activeSection === "PROJECTS" && (
          <div className="text-center">
            <h1 className="text-4xl font-extralight tracking-tighter">Project Archives</h1>
            <p className="text-zinc-500 mt-4 font-mono text-xs uppercase">Initializing grid...</p>
          </div>
        )}


      {activeSection === "EXPERIENCE" && (
  <div className="max-w-4xl w-full px-10 animate-in fade-in slide-in-from-right-8 duration-1000">
    {/* Section Header */}
    <h2 className="text-zinc-500 font-mono text-[10px] tracking-[0.8em] uppercase mb-12">
      Professional Protocol
    </h2>

    {/* The Experience Card */}
    <div className="relative group">
      {/* 1. The Glow Effect (Background) */}
      <div className="absolute -inset-1 bg-gradient-to-r from-zinc-800 to-transparent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
      
      {/* 2. The Main Content Box */}
      <div className="relative bg-zinc-900/20 border border-zinc-800 p-10 rounded-2xl backdrop-blur-xl">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <h3 className="text-4xl font-light tracking-tight text-white">QA Test Engineer</h3>
            <p className="text-zinc-500 font-mono text-sm mt-2 tracking-widest uppercase">
              LG Soft India • Bengaluru
            </p>
          </div>
          <div className="px-4 py-1 border border-zinc-700 rounded-full text-[10px] font-mono text-zinc-400 uppercase tracking-tighter">
            Jan 2025 — Present
          </div>
        </div>

        {/* 3. Detailed Description */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h4 className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.2em]">Core Responsibility</h4>
            <p className="text-zinc-400 font-light leading-relaxed">
              Spearheading quality assurance cycles for critical system software, focusing on performance 
              optimization and robust bug-tracking methodologies.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.2em]">Key Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {["Regression Analysis", 
                "Agile/Jira Workflow", 
                "Defect Management", 
                "Embedded Systems", 
                "Test Suite Execution"].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-zinc-800/50 rounded text-xs text-zinc-300 border border-zinc-700/50">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}


    {/* 7. Full Professional Summary (The Hidden Section) */}
{activeSection === "SUMMARY" && (
  <div className="max-w-3xl px-10 animate-in fade-in zoom-in duration-1000">
    <header className="mb-12">
      <h2 className="text-zinc-500 font-mono text-[10px] tracking-[0.8em] uppercase mb-4">
        System Audit: Complete Profile
      </h2>
      <h1 className="text-5xl font-extralight tracking-tighter">Professional Summary</h1>
    </header>

    <div className="space-y-10 border-l border-zinc-800 pl-8 ml-2">
      {/* Education Block */}
      <section className="relative">
        <div className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-zinc-500 border-2 border-black" />
        <h3 className="text-zinc-200 font-medium mb-3 uppercase text-xs tracking-widest">01. Academic Foundation</h3>
        <ul className="space-y-2 text-zinc-400 font-light list-disc list-inside marker:text-zinc-600">
          <li>Graduated with a <span className="text-zinc-200">B.Tech in Information Technology</span>.</li>
          <li>In-depth knowledge of software life cycles, database management, and system architecture.</li>
        </ul>
      </section>

      {/* Professional Block */}
      <section className="relative">
        <div className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-zinc-200 border-2 border-black" />
        <h3 className="text-zinc-200 font-medium mb-3 uppercase text-xs tracking-widest">02. Industry Expertise</h3>
        <ul className="space-y-2 text-zinc-400 font-light list-disc list-inside marker:text-zinc-600">
          <li>Currently serving as a <span className="text-zinc-200">QA Test Engineer at LG Soft India</span>.</li>
          <li>Specializing in <span className="text-zinc-200">Embedded Systems Testing</span> for the Smart TV ecosystem.</li>
          <li>Expert in <span className="text-zinc-200">Manual QA methodologies</span>, regression testing, and Jira-based defect tracking.</li>
        </ul>
      </section>

      {/* Technical Evolution Block */}
      <section className="relative">
        <div className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-white border-2 border-black shadow-[0_0_10px_rgba(255,255,255,0.3)]" />
        <h3 className="text-zinc-200 font-medium mb-3 uppercase text-xs tracking-widest">03. Technical Evolution</h3>
        <ul className="space-y-2 text-zinc-400 font-light list-disc list-inside marker:text-zinc-600">
          <li>Transitioning into <span className="text-zinc-200">Full-Stack Development</span> with focus on Next.js and React.</li>
          <li>Building AI-integrated interfaces (like this portfolio) and custom UI engines.</li>
          <li>Dedicated to bridging the gap between high-quality testing and high-performance code.</li>
        </ul>
      </section>
    </div>

    <button 
      onClick={() => setActiveSection("HOME")}
      className="mt-12 px-8 py-3 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-500 transition-all text-[10px] font-mono uppercase tracking-[0.3em] rounded-full"
    >
      Reset System
    </button>
  </div>
)}



        {activeSection === "CONTACT" && (
  <div className="max-w-2xl px-10 animate-in fade-in slide-in-from-top-8 duration-1000">
    <header className="mb-12">
      <h2 className="text-zinc-500 font-mono text-[10px] tracking-[0.8em] uppercase mb-4">
        Communication Portal
      </h2>
      <h1 className="text-5xl font-extralight tracking-tighter">Get in Touch</h1>
    </header>

    <div className="grid grid-cols-1 gap-6">
      {/* Email Card */}
      <div className="group relative p-8 rounded-2xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-xl transition-all hover:border-zinc-500">
        <h3 className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mb-2">Electronic Mail</h3>
        <p className="text-2xl font-light text-zinc-200">Sindhu22204@gmail.com</p>
        <button 
          onClick={() => {
            navigator.clipboard.writeText("SIndhu22204@gmail.com");
            alert("Email copied to clipboard!");
          }}
          className="mt-4 text-[10px] font-mono text-zinc-600 hover:text-white transition-colors uppercase tracking-widest"
        >
          [ Copy Address ]
        </button>
      </div>

      {/* Social/Professional Links */}
      <div className="grid grid-cols-2 gap-6">
        <a 
          href="https://www.linkedin.com/in/sindhu-l-6a689b231/" 
          target="_blank" 
          className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-800/40 transition-all text-center"
        >
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-2">Network</span>
          <span className="text-lg font-light">LinkedIn</span>
        </a>
        
        <a 
          href="https://github.com/Sindhu22204" 
          target="_blank" 
          className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-800/40 transition-all text-center"
        >
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-2">Codebase</span>
          <span className="text-lg font-light">GitHub</span>
        </a>
      </div>
    </div>

    <button 
      onClick={() => setActiveSection("HOME")}
      className="mt-12 px-6 py-2 border border-zinc-800 text-zinc-500 hover:text-white hover:border-white transition-all text-xs font-mono uppercase tracking-widest"
    >
      Back to Interface
    </button>
  </div>
)}

      </div>
    </main>
  );
}