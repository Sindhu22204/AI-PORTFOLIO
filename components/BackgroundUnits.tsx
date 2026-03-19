"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const tech = ["QA", "NEXT.JS", "REACT", "SQL", "DATA", "UI/UX", "LOGIC"];

interface FloatingElement {
  top: string;
  left: string;
  label: string;
  duration: number;
}

export default function Background() {
  const [elements, setElements] = useState<FloatingElement[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const newElements: FloatingElement[] = [...Array(25)].map((_, i) => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      label: tech[i % tech.length],
      duration: Math.random() * 2 + 1, // Faster duration for visible vibration
    }));
    
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setElements(newElements);
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="fixed inset-0 -z-10 bg-black" />;
  }

  return (
    <div className="fixed inset-0 -z-10 bg-black overflow-hidden">
      {elements.map((el, i) => (
        <motion.span
          key={i}
          className="absolute text-[40px] font-bold text-white select-none"
          style={{ 
            top: el.top, 
            left: el.left,
          }}
          animate={{ 
            // This creates a "vibration" by moving 2 pixels in random directions
            x: [0, -1, 1, -1, 0],
            y: [0, 1, -1, 1, 0],
            opacity: [0.1, 0.3, 0.1], 
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: el.duration,
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {el.label}
        </motion.span>
      ))}
    </div>
  );
}