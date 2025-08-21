import type { Quote } from '@/lib/quotes';
import QuoteCard from './QuoteCard';
import Link from 'next/link';

interface QuoteGridProps {
  quotes: Quote[];
}

export default function QuoteGrid({ quotes }: QuoteGridProps) {
  return (
    <div
      className="w-full columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-0"
    >
      {quotes.map((quote, index) => (
        <Link href={`/echo/${quote.id}`} key={quote.id}>
          <QuoteCard quote={quote} style={{ animationDelay: `${index * 100}ms` }} />
        </Link>
      ))}
    </div>
  );
}
