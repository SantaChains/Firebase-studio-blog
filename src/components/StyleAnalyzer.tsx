'use client';

import { useEffect, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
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
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/80 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Analyze Style
    </Button>
  );
}

export default function StyleAnalyzer({ onNewQuote }: StyleAnalyzerProps) {
  const [state, dispatch] = useActionState(formAction, initialState);
  const [quote, setQuote] = useState('');

  useEffect(() => {
    if (state.result?.isConsistent && state.input?.quote && state.timestamp > 0) {
      onNewQuote({
        id: state.timestamp,
        quote: state.input.quote,
        author: 'SantaChains',
        hint: state.input.quote.substring(0, 30) + '...',
      });
      setQuote('');
    }
  }, [state.timestamp, state.result, state.input, onNewQuote]);

  return (
    <Card className="w-full max-w-2xl mx-auto bg-white/30 backdrop-blur-sm border-primary/20 shadow-lg mb-12">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Echoes of Kawabata</CardTitle>
        <CardDescription>
          Enter a phrase or a quote to see if it resonates with the style of Yasunari Kawabata.
          If consistent, it will join the stream of echoes below.
        </CardDescription>
      </CardHeader>
      <form action={dispatch}>
        <CardContent className="space-y-4">
          <Textarea
            name="quote"
            placeholder="The sound of the wind... a silent bell..."
            className="min-h-[100px] bg-background/50 focus:bg-background"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            required
            minLength={10}
          />
          {state.result && (
            <Alert variant={state.result.isConsistent ? 'default' : 'destructive'} className="bg-background/50">
              {state.result.isConsistent ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <XCircle className="h-4 w-4 text-red-500" />
              )}
              <AlertTitle className={state.result.isConsistent ? 'text-green-700' : 'text-red-700'}>
                {state.result.isConsistent ? 'Stylistically Consistent!' : 'Needs Improvement'}
              </AlertTitle>
              <AlertDescription>
                {state.result.isConsistent ? 'This quote aligns well with Kawabata\'s style.' : state.result.suggestions}
              </AlertDescription>
            </Alert>
          )}
          {state.error && (
            <Alert variant="destructive" className="bg-background/50">
              <XCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
