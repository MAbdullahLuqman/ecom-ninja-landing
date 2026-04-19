'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// The Word component handles the light-to-dark transition for each individual word
const Word = ({ children, progress, range }) => {
  // Maps the scroll progress to opacity (0.1 is light grey, 1 is solid black)
  const opacity = useTransform(progress, range, [0.1, 1]);
  
  return (
    <span className="relative inline-block mr-[1.2vw] mt-[1vw]">
      {/* The base layer: Faint, light grey text */}
      <span className="absolute text-[#111111]/10">{children}</span>
      
      {/* The top layer: Solid black text that fills in on scroll */}
      <motion.span style={{ opacity }} className="text-[#111111] relative z-10">
        {children}
      </motion.span>
    </span>
  );
};

export default function VisionSection() {
  // We attach the ref directly to the text container now for perfect tracking
  const textRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: textRef,
    // "start 0.85" -> starts revealing when the top of the text hits the bottom 15% of the screen
    // "end 0.5" -> finishes revealing when the bottom of the text hits the middle of the screen
    offset: ['start 0.85', 'end 0.5'], 
  });

  const text = "WE BELIEVE THAT E-COMMERCE SHOULD ADAPT TO YOUR LIFESTYLE, NOT THE OTHER WAY AROUND. WE DESIGN BUSINESS MODELS THAT FEEL NATURAL AND SCALABLE, WHERE AUTOMATION SEAMLESSLY SUPPORTS AND EXTENDS YOUR INCOME CAPABILITIES. OUR PHILOSOPHY ISN'T ABOUT GRINDING FOR ITS OWN SAKE—IT'S ABOUT MAKING DIGITAL REAL ESTATE A MEANINGFUL EXTENSION OF YOUR WEALTH.";
  
  const words = text.split(" ");

  return (
    <section className="bg-[#e5e5e5] min-h-screen py-40 px-6 border-t border-[#111111]/10 flex flex-col justify-center">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 max-w-[95vw] mx-auto w-full">
        
        {/* Left Column: Tiny Section Label */}
        <div className="md:col-span-2">
          <h3 className="sticky top-32 text-[10px] md:text-xs font-mono uppercase tracking-widest font-bold text-[#111111]">
            Our Vision
          </h3>
        </div>

        {/* Right Column: The Tracking Text Container */}
        <div className="md:col-span-10">
          <p 
            ref={textRef} 
            className="text-[6vw] md:text-[4.5vw] font-black uppercase tracking-tighter leading-[0.9] m-0"
          >
            {words.map((word, i) => {
              // Calculate the start and end progress for each specific word
              const start = i / words.length;
              const end = start + (1 / words.length);
              
              return (
                <Word key={i} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </Word>
              );
            })}
          </p>
        </div>

      </div>
    </section>
  );
}