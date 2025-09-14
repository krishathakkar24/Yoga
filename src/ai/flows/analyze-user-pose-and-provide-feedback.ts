// @ts-nocheck
'use server';
/**
 * @fileOverview A yoga pose analysis AI agent that uses the webcam to analyze the user's pose and provide real-time feedback.
 *
 * - analyzeUserPoseAndProvideFeedback - A function that handles the pose analysis process.
 * - AnalyzeUserPoseAndProvideFeedbackInput - The input type for the analyzeUserPoseAndProvideFeedback function.
 * - AnalyzeUserPoseAndProvideFeedbackOutput - The return type for the analyzeUserPoseAndProvideFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUserPoseAndProvideFeedbackInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the user's yoga pose, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  poseName: z.string().describe('The name of the yoga pose.'),
});
export type AnalyzeUserPoseAndProvideFeedbackInput = z.infer<
  typeof AnalyzeUserPoseAndProvideFeedbackInputSchema
>;

const AnalyzeUserPoseAndProvideFeedbackOutputSchema = z.object({
  feedback: z.string().describe('The feedback on the user yoga pose.'),
});
export type AnalyzeUserPoseAndProvideFeedbackOutput = z.infer<
  typeof AnalyzeUserPoseAndProvideFeedbackOutputSchema
>;

export async function analyzeUserPoseAndProvideFeedback(
  input: AnalyzeUserPoseAndProvideFeedbackInput
): Promise<AnalyzeUserPoseAndProvideFeedbackOutput> {
  return analyzeUserPoseAndProvideFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUserPoseAndProvideFeedbackPrompt',
  input: {schema: AnalyzeUserPoseAndProvideFeedbackInputSchema},
  output: {schema: AnalyzeUserPoseAndProvideFeedbackOutputSchema},
  prompt: `You are an expert yoga instructor. You will analyze the user's yoga pose and provide feedback on how to improve their form and prevent injuries.

  The user is attempting the following pose: {{{poseName}}}

  Here is a photo of the user's pose:
  {{media url=photoDataUri}}

  Provide detailed feedback on how to improve their form, and explain why the improvements are important.
  `,
});

const analyzeUserPoseAndProvideFeedbackFlow = ai.defineFlow(
  {
    name: 'analyzeUserPoseAndProvideFeedbackFlow',
    inputSchema: AnalyzeUserPoseAndProvideFeedbackInputSchema,
    outputSchema: AnalyzeUserPoseAndProvideFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
