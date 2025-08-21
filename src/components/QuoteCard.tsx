import type { Quote } from '@/lib/quotes';
import { Card, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface QuoteCardProps {
  quote: Quote;
  style?: React.CSSProperties;
}

export default function QuoteCard({ quote, style }: QuoteCardProps) {
  return (
    <div className="p-2 break-inside-avoid opacity-0 animate-fade-in" style={style}>
      <Card className="bg-white/30 backdrop-blur-sm border-primary/20 shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
        <CardHeader>
          {quote.quote ? (
            <CardTitle className="text-xl font-normal text-foreground/80 leading-relaxed">
              "{quote.quote}"
            </CardTitle>
          ) : (
            <CardTitle className="text-xl font-normal text-foreground/80 leading-relaxed italic">
              {quote.hint}
            </CardTitle>
          )}
        </CardHeader>
        <CardFooter>
          <p className="text-sm text-muted-foreground w-full text-right">— {quote.author}</p>
        </CardFooter>
      </Card>
    </div>
  );
}
