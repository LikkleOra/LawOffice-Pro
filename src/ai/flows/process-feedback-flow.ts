'use server';

/**
 * @fileOverview A consolidated AI agent to process client feedback.
 *
 * - processFeedback - A function that summarizes feedback and generates a testimonial.
 * - ProcessFeedbackInput - The input type for the processFeedback function.
 * - ProcessedFeedbackOutput - The return type for the processFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProcessFeedbackInputSchema = z.object({
  feedback: z
    .string()
    .describe('The client feedback to be processed.'),
});
export type ProcessFeedbackInput = z.infer<typeof ProcessFeedbackInputSchema>;

const ProcessedFeedbackOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the client feedback.'),
  positiveHighlights: z.string().describe('Highlights of positive aspects from the feedback.'),
  improvementAreas: z.string().describe('Identified areas for improvement based on the feedback.'),
  testimonial: z.string().describe('A generated, marketing-ready testimonial based on the positive highlights.'),
});
export type ProcessedFeedbackOutput = z.infer<typeof ProcessedFeedbackOutputSchema>;


export async function processFeedback(
  input: ProcessFeedbackInput
): Promise<ProcessedFeedbackOutput> {
  return processFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'processFeedbackPrompt',
  input: {schema: ProcessFeedbackInputSchema},
  output: {schema: ProcessedFeedbackOutputSchema},
  prompt: `You are an AI assistant for a law firm. You will be given raw client feedback. Your job is to perform two tasks:

1.  **Analyze the Feedback**: Summarize the feedback, identify positive highlights, and point out areas for improvement.
2.  **Generate a Testimonial**: Based on the positive aspects, write a short, compelling, and authentic-sounding testimonial. It should be no more than three sentences and should not mention any negative points.

Client Feedback: {{{feedback}}}`,
});

const processFeedbackFlow = ai.defineFlow(
  {
    name: 'processFeedbackFlow',
    inputSchema: ProcessFeedbackInputSchema,
    outputSchema: ProcessedFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
