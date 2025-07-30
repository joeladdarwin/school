'use server';

/**
 * @fileOverview Generates engaging welcome messages for the homepage using AI.
 *
 * - generateWelcomeMessage - A function that generates a welcome message.
 * - GenerateWelcomeMessageInput - The input type for the generateWelcomeMessage function.
 * - GenerateWelcomeMessageOutput - The return type for the generateWelcomeMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWelcomeMessageInputSchema = z.object({
  schoolName: z.string().describe('The name of the school.'),
  keyAspects: z.string().describe('Key aspects or highlights of the school (e.g., academic excellence, sports achievements, community involvement).'),
  targetAudience: z.string().describe('The target audience for the welcome message (e.g., prospective students, parents, visitors).'),
});

export type GenerateWelcomeMessageInput = z.infer<typeof GenerateWelcomeMessageInputSchema>;

const GenerateWelcomeMessageOutputSchema = z.object({
  welcomeMessage: z.string().describe('The generated welcome message for the school homepage.'),
});

export type GenerateWelcomeMessageOutput = z.infer<typeof GenerateWelcomeMessageOutputSchema>;

export async function generateWelcomeMessage(input: GenerateWelcomeMessageInput): Promise<GenerateWelcomeMessageOutput> {
  return generateWelcomeMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWelcomeMessagePrompt',
  input: {schema: GenerateWelcomeMessageInputSchema},
  output: {schema: GenerateWelcomeMessageOutputSchema},
  prompt: `You are an AI assistant tasked with generating a welcome message for a school homepage.

  Given the following information, create an engaging and informative welcome message tailored to the specified target audience.

  School Name: {{{schoolName}}}
  Key Aspects: {{{keyAspects}}}
  Target Audience: {{{targetAudience}}}  
  Welcome Message: `,
});

const generateWelcomeMessageFlow = ai.defineFlow(
  {
    name: 'generateWelcomeMessageFlow',
    inputSchema: GenerateWelcomeMessageInputSchema,
    outputSchema: GenerateWelcomeMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
