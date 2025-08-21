// This file uses server-side code.
'use server';

/**
 * @fileOverview Style analysis AI agent, checking against Yasunari Kawabata's writing style.
 *
 * - analyzeStyle - Function to analyze the style of a given quote.
 * - StyleAnalyzerInput - Input type for the analyzeStyle function.
 * - StyleAnalyzerOutput - Return type for the analyzeStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StyleAnalyzerInputSchema = z.object({
  quote: z.string().describe('The quote to analyze for stylistic consistency with Yasunari Kawabata.'),
});
export type StyleAnalyzerInput = z.infer<typeof StyleAnalyzerInputSchema>;

const StyleAnalyzerOutputSchema = z.object({
  isConsistent: z.boolean().describe('Whether the quote is stylistically consistent with Yasunari Kawabata.'),
  suggestions: z.string().describe('A short, actionable suggestion to improve the quote to better match Yasunari Kawabata\'s style. This should be a single sentence.'),
});
export type StyleAnalyzerOutput = z.infer<typeof StyleAnalyzerOutputSchema>;

export async function analyzeStyle(input: StyleAnalyzerInput): Promise<StyleAnalyzerOutput> {
  return styleAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'styleAnalyzerPrompt',
  input: {schema: StyleAnalyzerInputSchema},
  output: {schema: StyleAnalyzerOutputSchema},
  prompt: `You are an expert literary critic, specializing in the works of Yasunari Kawabata.

You will analyze the provided quote and determine if its writing style is consistent with that of Yasunari Kawabata. Consider his use of subtlety, his focus on nature, and his exploration of the transient nature of beauty.

Quote: {{{quote}}}

Based on your analysis, determine if the quote is stylistically consistent with Kawabata's writing.
If it is not consistent, provide a single, short, and actionable suggestion on how to improve the quote to better align with his style.
Return the result in JSON format.
`,
});

const styleAnalyzerFlow = ai.defineFlow(
  {
    name: 'styleAnalyzerFlow',
    inputSchema: StyleAnalyzerInputSchema,
    outputSchema: StyleAnalyzerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
