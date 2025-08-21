import type { Quote } from '@/lib/quotes';
import { Card, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface QuoteCardProps {
  quote: Quote;
  style?: React.CSSProperties;
}

export default function QuoteCard({ quote, style }: QuoteCardProps) {
  return (
    <div className="p-2 break-inside-avoid opacity-0 animate-fade-in transition-all duration-300 ease-out hover:!opacity-100" style={style}>
      <Card className="bg-card/30 backdrop-blur-md border-primary/10 shadow-lg hover:shadow-accent/20 hover:-translate-y-1 transition-all duration-300 h-full">
        <CardHeader>
          {quote.quote ? (
            <CardTitle className="text-2xl font-normal text-foreground/90 leading-relaxed italic">
              "{quote.quote}"
            </CardTitle>
          ) : (
            <CardTitle className="text-2xl font-normal text-foreground/60 leading-relaxed italic">
              {quote.hint}
            </CardTitle>
          )}
        </CardHeader>
        <CardFooter>
          <p className="text-base text-muted-foreground w-full text-right">— {quote.author}</p>
        </CardFooter>
      </Card>
    </div>
  );
}
