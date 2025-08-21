'use client';

import { useState, useEffect, useRef } from 'react';
import type { Quote } from '@/lib/quotes';
import AnimatedBackground from '@/components/AnimatedBackground';
import StyleAnalyzer from '@/components/StyleAnalyzer';
import QuoteGrid from '@/components/QuoteGrid';

export default function Home() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const response = await fetch('/api/quotes');
        if (response.ok) {
          const initialQuotes = await response.json();
          setQuotes(initialQuotes);
        }
      } catch (error) {
        console.error("Failed to fetch quotes:", error);
      }
      setIsLoaded(true);
    };

    fetchQuotes();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (mainContentRef.current) {
        const scrollTop = window.scrollY;
        // Apply a subtle parallax effect
        mainContentRef.current.style.transform = `translateY(${scrollTop * 0.2}px)`;
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNewQuote = (newQuote: Quote) => {
    setQuotes(prevQuotes => [newQuote, ...prevQuotes]);
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <AnimatedBackground />
      {/* Parallax container */}
      <div className="absolute top-0 left-0 w-full h-full" style={{ perspective: '1000px' }}>
        <div ref={mainContentRef} className="relative z-10 transition-transform duration-100 ease-out">
          <header className="p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary from-30% to-foreground/80">
              Moonlit Echo
            </h1>
          </header>

          <div className="px-4 md:px-8 pb-12">
            <StyleAnalyzer onNewQuote={handleNewQuote} />
            {isLoaded && <QuoteGrid quotes={quotes} />}
          </div>
        </div>
      </div>
    </main>
  );
}
