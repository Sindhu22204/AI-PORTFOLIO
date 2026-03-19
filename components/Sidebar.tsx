"use client";

import { motion } from "framer-motion";
import { FolderCode, Home, MessageSquare, ShieldCheck, User } from "lucide-react";
import { useState } from "react";

// 1. Define the "Shape" of the props (The Contract)
interface SidebarProps {
  onNavigate: (section: string) => void;
}

// 2. Tell the function to use these props
export default function Sidebar({ onNavigate }: SidebarProps) {
  const [isHovered, setIsHovered] = useState(false);

  const navItems = [
    { name: "Home", icon: <Home size={24} />, state: "HOME" }, // Changed Brief to Home
    { name: "Brief", icon: <User size={24} />, state: "BRIEF" },
    { name: "Experience", icon: <ShieldCheck size={24} />, state: "EXPERIENCE"},
    { name: "Projects", icon: <FolderCode size={24} />, state: "PROJECTS" },
    { name: "Contact", icon: <MessageSquare size={24} />, state: "CONTACT" },
    
  ];

  return (
    <motion.nav
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed left-0 top-0 h-full bg-zinc-900/50 backdrop-blur-md text-white z-50 flex flex-col py-8 border-r border-zinc-800"
      animate={{ width: isHovered ? 240 : 80 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="flex flex-col gap-10 px-6 ">
        {navItems.map((item) => (
          <div 
            key={item.name} 
            // 3. When clicked, call the onNavigate function!
            onClick={() => onNavigate(item.state)}
            className="flex items-center gap-4 cursor-pointer group"
          >
            <div className="text-zinc-400 group-hover:text-white transition-colors">
              {item.icon}
            </div>
            
            <motion.span
              animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
              className="font-medium whitespace-nowrap text-zinc-300 group-hover:text-white"
            >
              {item.name}
            </motion.span>
          </div>
        ))}
      </div>
    </motion.nav>
  );
}