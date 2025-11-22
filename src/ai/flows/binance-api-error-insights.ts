'use server';

/**
 * @fileOverview A Genkit flow for diagnosing Binance API errors.
 *
 * - diagnoseBinanceApiError - A function that takes a Binance API error message and returns a diagnosis, suggestions, and links to Binance documentation.
 * - BinanceApiErrorInsightsInput - The input type for the diagnoseBinanceApiError function.
 * - BinanceApiErrorInsightsOutput - The return type for the diagnoseBinanceApiError function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BinanceApiErrorInsightsInputSchema = z.object({
  errorMessage: z.string().describe('The error message returned by the Binance API.'),
});

export type BinanceApiErrorInsightsInput = z.infer<typeof BinanceApiErrorInsightsInputSchema>;

const BinanceApiErrorInsightsOutputSchema = z.object({
  diagnosis: z.string().describe('A diagnosis of the potential causes of the error.'),
  suggestions: z.string().describe('Suggestions for resolving the error.'),
  documentationLinks: z.string().describe('Links to relevant Binance API documentation.'),
});

export type BinanceApiErrorInsightsOutput = z.infer<typeof BinanceApiErrorInsightsOutputSchema>;

export async function diagnoseBinanceApiError(input: BinanceApiErrorInsightsInput): Promise<BinanceApiErrorInsightsOutput> {
  return binanceApiErrorInsightsFlow(input);
}

const binanceApiErrorInsightsPrompt = ai.definePrompt({
  name: 'binanceApiErrorInsightsPrompt',
  input: {schema: BinanceApiErrorInsightsInputSchema},
  output: {schema: BinanceApiErrorInsightsOutputSchema},
  prompt: `You are an expert in the Binance API and troubleshooting common errors.

  Based on the error message provided, diagnose the potential causes of the error, offer suggestions for resolving it, and provide links to relevant Binance API documentation.

  Error Message: {{{errorMessage}}}
  \nEnsure that the response includes diagnosis, suggestions and documentationLinks fields.
`,
});

const binanceApiErrorInsightsFlow = ai.defineFlow(
  {
    name: 'binanceApiErrorInsightsFlow',
    inputSchema: BinanceApiErrorInsightsInputSchema,
    outputSchema: BinanceApiErrorInsightsOutputSchema,
  },
  async input => {
    const {output} = await binanceApiErrorInsightsPrompt(input);
    return output!;
  }
);
