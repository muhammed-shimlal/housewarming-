"use client";
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const openGate = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.play(); // Play music on interaction
    }
  };

  return (
    <main className="relative min-h-screen bg-[#fdfaf5] overflow-hidden">
      {/* Background Music */}
      <audio ref={audioRef} src="/audio/rahmatun-lil-alameen.mp3" loop />

      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
            exit={{ opacity: 0 }}
            transition={{ duration: 1, delay: 1 }} // Fade out entire overlay after gate opens
          >
            {/* The Clickable Container - This must have a specific aspect ratio now */}
            <div 
              className="relative w-full h-full max-w-4xl aspect-[9/16] flex cursor-pointer"
              onClick={openGate}
            >
              
              {/* --- Layer 1: The Foyer Background (Static) --- */}
              <img 
                src="/images/background_foyer.png" 
                alt="Foyer View" 
                className="absolute inset-0 w-full h-full object-cover z-0" 
              />

              {/* --- Layer 2 & 3: The Animating Gates - REARRANGED FOR PERFECT FIT --- */}
              {/* We create a container just for the gates that mirrors the shape of the entry void */}
              <div className="absolute inset-0 z-10 flex w-full h-full">
                
                {/* Left Gate Panel Container */}
                <motion.div
                  className="w-1/2 h-full overflow-hidden"
                  exit={{ x: '-100%', rotateY: -35 }} // Moves left & slightly rotates
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                >
                  <img 
                    src="/images/left_gate.png" 
                    alt="Left Gate" 
                    className="w-full h-full object-cover object-right origin-right" // Key change: object-cover & object-right
                  />
                </motion.div>

                {/* Right Gate Panel Container */}
                <motion.div
                  className="w-1/2 h-full overflow-hidden"
                  exit={{ x: '100%', rotateY: 35 }} // Moves right & slightly rotates
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                >
                  <img 
                    src="/images/right_gate.png" 
                    alt="Right Gate" 
                    className="h-full object-cover object-left origin-left" // Key change: object-cover & object-left
                  />
                </motion.div>
              </div>

              {/* --- Layer 4: Tap Interaction Hint --- */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <motion.div 
                  animate={{ scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                  className="bg-white/20 backdrop-blur-lg p-5 rounded-full text-white font-serif tracking-widest uppercase border border-white/40 shadow-xl"
                >
                  Tap to Enter
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Main Invitation Content (Inside the House!) --- */}
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-10 z-0">
        {/* Same invitation text as before */}
      </div>
    </main>
  );
}