import { NextResponse } from 'next/server';
import { initialQuotes } from '@/lib/quotes';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const quoteId = parseInt(params.id, 10);
  const quote = initialQuotes.find(q => q.id === quoteId);

  // In a real app, you would fetch a new quote from a database
  // For now, we'll just pull from our static list
  const newQuote = {
      id: 7,
      author: 'Kawabata',
      quote: "The earth was a planet bathed in a shower of human tears.",
      hint: 'A shower of human tears.'
  }

  if (quote) {
    // If the quote exists in the initial list, return it
    return NextResponse.json(quote);
  } else if (quoteId === newQuote.id) {
    // If the quote is the "new" one, return it
    return NextResponse.json(newQuote);
  } else {
    // If no quote is found, return a 404
    return new NextResponse('Quote not found', { status: 404 });
  }
}
