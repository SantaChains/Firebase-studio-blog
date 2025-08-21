'use client';

import { useState, useEffect } from 'react';
import type { Quote } from '@/lib/quotes';
import AnimatedBackground from '@/components/AnimatedBackground';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EchoPage({ params }: { params: { id: string } }) {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQuote = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/quotes/${params.id}`);
        if (!response.ok) {
          throw new Error('Could not find the echo in the void.');
        }
        const data = await response.json();
        setQuote(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (params.id) {
      fetchQuote();
    }
  }, [params.id]);

  return (
    <main className="relative min-h-screen overflow-x-hidden flex items-center justify-center p-4">
      <AnimatedBackground />
      <div className="relative z-10 w-full max-w-4xl">
         <Link href="/" className="absolute -top-12 left-0 flex items-center gap-2 text-primary hover:text-foreground transition-colors">
            <ArrowLeft size={16} />
            Back to the stream
        </Link>
        {isLoading && (
            <Card className="w-full bg-card/30 backdrop-blur-md border-primary/10 shadow-lg">
                <CardHeader>
                    <div className="h-8 bg-muted/50 rounded w-3/4 animate-pulse" />
                </CardHeader>
                <CardContent>
                    <div className="h-4 bg-muted/50 rounded w-full animate-pulse mb-2" />
                    <div className="h-4 bg-muted/50 rounded w-5/6 animate-pulse" />
                </CardContent>
                 <CardFooter>
                    <div className="h-6 bg-muted/50 rounded w-1/4 ml-auto animate-pulse" />
                </CardFooter>
            </Card>
        )}
        {error && (
             <Card className="w-full bg-destructive/20 backdrop-blur-md border-destructive/50 shadow-lg text-destructive-foreground">
                <CardHeader>
                    <CardTitle>An Echo Lost</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>{error}</p>
                </CardContent>
            </Card>
        )}
        {quote && (
          <Card className="w-full bg-card/50 backdrop-blur-lg border-primary/10 shadow-2xl shadow-primary/5 animate-fade-in">
            <CardHeader>
              <CardTitle className="text-4xl md:text-5xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary from-30% to-foreground/80 leading-snug">
                "{quote.quote || quote.hint}"
              </CardTitle>
            </CardHeader>
            <CardFooter>
                 <p className="text-xl text-muted-foreground w-full text-right">— {quote.author}</p>
            </CardFooter>
          </Card>
        )}
      </div>
    </main>
  );
}
