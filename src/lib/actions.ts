'use server';

import {z} from 'zod';
import {generateEventDescription} from '@/ai/flows/generate-event-description';
import {revalidatePath} from 'next/cache';
import { promises as fs } from 'fs';
import path from 'path';

const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  date: z.string().min(1, 'Date is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
});

const welcomeMessageSchema = z.object({
  welcomeMessage: z.string().min(10, 'Message must be at least 10 characters'),
});

const welcomeMessageFilePath = path.join(process.cwd(), 'src/lib/welcome-message.txt');

export async function getWelcomeMessage() {
  try {
    return await fs.readFile(welcomeMessageFilePath, 'utf-8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return "Welcome to St. Lassalle Thoothukudi! We're dedicated to fostering a vibrant learning community where students can achieve their full potential through academic excellence, a vibrant community, and innovative programs.";
    }
    throw error;
  }
}

export async function updateWelcomeMessageAction(prevState: any, formData: FormData) {
   const validatedFields = welcomeMessageSchema.safeParse({
    welcomeMessage: formData.get('welcomeMessage'),
  });
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    await fs.writeFile(welcomeMessageFilePath, validatedFields.data.welcomeMessage);
    revalidatePath('/');
    return { message: 'Welcome message updated successfully!' };
  } catch (error) {
    console.error('Failed to save welcome message:', error);
    return { message: 'Failed to update welcome message.', errors: {} };
  }
}

export async function generateDescriptionAction(title: string) {
  if (!title) {
    return {error: 'Title is required to generate a description.'};
  }
  try {
    const result = await generateEventDescription({eventTitle: title});
    return {description: result.eventDescription};
  } catch (error) {
    console.error(error);
    return {error: 'Failed to generate description.'};
  }
}

export async function addEventAction(prevState: any, formData: FormData) {
  const validatedFields = eventSchema.safeParse({
    title: formData.get('title'),
    date: formData.get('date'),
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
    };
  }

  // In a real app, you would save this data to a database.
  console.log('New Event Submitted:', validatedFields.data);

  // Revalidate the news page to show the new event if it were a real database
  revalidatePath('/news');

  return {
    message: `Event "${validatedFields.data.title}" added successfully!`,
    errors: {},
  };
}
