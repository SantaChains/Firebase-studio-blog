import { NextResponse } from 'next/server';
import { initialQuotes } from '@/lib/quotes';

export async function GET() {
  // In a real app, you might fetch this from a database
  // This serves the initial "hints" to populate the page
  return NextResponse.json(initialQuotes);
}
