'use server';

/**
 * @fileOverview Summarizes client feedback to identify areas for improvement and positive testimonials.
 *
 * - summarizeClientFeedback - A function that summarizes client feedback.
 * - ClientFeedbackSummarizationInput - The input type for the summarizeClientFeedback function.
 * - ClientFeedbackSummarizationOutput - The return type for the summarizeClientFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClientFeedbackSummarizationInputSchema = z.object({
  feedback: z
    .string()
    .describe('The client feedback to be summarized.'),
});
export type ClientFeedbackSummarizationInput = z.infer<typeof ClientFeedbackSummarizationInputSchema>;

const ClientFeedbackSummarizationOutputSchema = z.object({
  summary: z.string().describe('A summary of the client feedback.'),
  positiveHighlights: z.string().describe('Highlights of positive aspects of the feedback.'),
  improvementAreas: z.string().describe('Identified areas for improvement based on the feedback.'),
});
export type ClientFeedbackSummarizationOutput = z.infer<typeof ClientFeedbackSummarizationOutputSchema>;

export async function summarizeClientFeedback(
  input: ClientFeedbackSummarizationInput
): Promise<ClientFeedbackSummarizationOutput> {
  return summarizeClientFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'clientFeedbackSummarizationPrompt',
  input: {schema: ClientFeedbackSummarizationInputSchema},
  output: {schema: ClientFeedbackSummarizationOutputSchema},
  prompt: `You are an AI assistant helping lawyers understand client feedback.

  Summarize the following client feedback, identify positive highlights, and point out areas for improvement.
  \n
  Feedback: {{{feedback}}}
  \n
  Summary:
  Positive Highlights:
  Improvement Areas: `,
});

const summarizeClientFeedbackFlow = ai.defineFlow(
  {
    name: 'summarizeClientFeedbackFlow',
    inputSchema: ClientFeedbackSummarizationInputSchema,
    outputSchema: ClientFeedbackSummarizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
