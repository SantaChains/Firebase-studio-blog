'use client';

import { useEffect, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle, Wand2 } from 'lucide-react';
import { analyzeStyle, StyleAnalyzerOutput, StyleAnalyzerInput } from '@/ai/flows/style-analyzer';
import type { Quote } from '@/lib/quotes';

interface StyleAnalyzerProps {
  onNewQuote: (quote: Quote) => void;
}

type FormState = {
  result: StyleAnalyzerOutput | null;
  error: string | null;
  input: StyleAnalyzerInput | null;
  timestamp: number;
};

const initialState: FormState = {
  result: null,
  error: null,
  input: null,
  timestamp: 0,
};

async function formAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const quote = formData.get('quote') as string;
  if (!quote || quote.trim().length < 10) {
    return { ...initialState, error: 'Quote must be at least 10 characters long.', timestamp: Date.now() };
  }
  try {
    const result = await analyzeStyle({ quote });
    return { result, error: null, input: { quote }, timestamp: Date.now() };
  } catch (e: any) {
    return { ...initialState, error: e.message || 'An unexpected error occurred.', timestamp: Date.now() };
  }
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
      Transcribe Echo
    </Button>
  );
}

export default function StyleAnalyzer({ onNewQuote }: StyleAnalyzerProps) {
  const [state, dispatch] = useActionState(formAction, initialState);
  const [quote, setQuote] = useState('');
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (state.timestamp > 0) {
      setKey(prevKey => prevKey + 1); // Force re-render of Alert
      if (state.result?.isConsistent && state.input?.quote) {
        onNewQuote({
          id: state.timestamp,
          quote: state.input.quote,
          author: 'You',
          hint: state.input.quote.substring(0, 30) + '...',
        });
        setQuote('');
      }
    }
  }, [state.timestamp, state.result, state.input, onNewQuote]);

  return (
    <Card className="w-full max-w-2xl mx-auto bg-card/50 backdrop-blur-lg border-primary/10 shadow-2xl shadow-primary/5 mb-12">
      <CardHeader>
        <CardTitle className="text-3xl font-headline font-bold text-center text-primary">Whispers of the Void</CardTitle>
        <CardDescription className="text-center text-foreground/70 text-lg">
          Pen a thought. If it resonates with the quiet aesthetic, it shall become an echo below.
        </CardDescription>
      </CardHeader>
      <form action={dispatch}>
        <CardContent className="space-y-4">
          <Textarea
            name="quote"
            placeholder="The snow country... a mirror of silence..."
            className="min-h-[100px] bg-input/50 focus:bg-input text-lg border-primary/20 focus:ring-primary"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            required
            minLength={10}
          />
          {state.timestamp > 0 && (
            <div key={key} className="animate-fade-in">
              {state.result && (
                <Alert variant={state.result.isConsistent ? 'default' : 'destructive'} className={state.result.isConsistent ? 'bg-green-950/50 border-green-500/30' : 'bg-red-950/50 border-red-500/30'}>
                  {state.result.isConsistent ? (
                    <CheckCircle className="h-4 w-4 text-green-400" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-400" />
                  )}
                  <AlertTitle className={state.result.isConsistent ? 'text-green-300' : 'text-red-300'}>
                    {state.result.isConsistent ? 'A Resonant Echo' : 'A Faint Whisper'}
                  </AlertTitle>
                  <AlertDescription className={state.result.isConsistent ? 'text-green-400/80' : 'text-red-400/80'}>
                    {state.result.isConsistent ? 'Your thought aligns with the void. It has been recorded.' : state.result.suggestions}
                  </AlertDescription>
                </Alert>
              )}
              {state.error && (
                <Alert variant="destructive" className="bg-red-950/50 border-red-500/30">
                  <XCircle className="h-4 w-4 text-red-400" />
                  <AlertTitle>Disruption</AlertTitle>
                  <AlertDescription className="text-red-400/80">{state.error}</AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
