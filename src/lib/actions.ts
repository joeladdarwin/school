
'use server';

import {z} from 'zod';
import {generateEventDescription} from '@/ai/flows/generate-event-description';
import {revalidatePath} from 'next/cache';
import { promises as fs } from 'fs';
import path from 'path';
import type { AboutUsContent } from './types';

const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  date: z.string().min(1, 'Date is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
});

const welcomeMessageSchema = z.object({
  welcomeMessage: z.string().min(10, 'Message must be at least 10 characters'),
});

const welcomeMessageFilePath = path.join(process.cwd(), 'src/lib/data/welcome-message.txt');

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
    const dataDir = path.dirname(welcomeMessageFilePath);
    await fs.mkdir(dataDir, { recursive: true });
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

const bannerUploadSchema = z.object({
  bannerImage: z.instanceof(File).refine((file) => file.size > 0, 'Image is required.'),
});

const UPLOAD_DIR = path.join(process.cwd(), 'public/uploads');

export async function uploadBannerImageAction(prevState: any, formData: FormData) {
  const validatedFields = bannerUploadSchema.safeParse({
    bannerImage: formData.get('bannerImage'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  const { bannerImage } = validatedFields.data;

  try {
    // Ensure upload directory exists
    await fs.mkdir(UPLOAD_DIR, { recursive: true });

    // Save the file
    const buffer = Buffer.from(await bannerImage.arrayBuffer());
    const filename = `${Date.now()}-${bannerImage.name}`;
    await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);

    revalidatePath('/');
    return { message: 'Banner image uploaded successfully!', errors: {} };
  } catch (error) {
    console.error('Failed to upload banner image:', error);
    return { message: 'Failed to upload image.', errors: {} };
  }
}

export async function getBannerImages() {
  try {
    const filenames = await fs.readdir(UPLOAD_DIR);
    return filenames.map(name => `/uploads/${name}`);
  } catch (error) {
     if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return []; // No uploads directory yet
    }
    throw error;
  }
}


// About Us Page Actions
const aboutUsContentFilePath = path.join(process.cwd(), 'src/lib/data/about-us-content.json');

const defaultAboutUsContent: AboutUsContent = {
    mission: "To provide a high-quality, comprehensive, and meaningful education for all students. We are committed to fostering a supportive and dynamic learning environment.",
    vision: "To empower students to acquire, demonstrate, articulate, and value knowledge and skills that will support them as life-long learners.",
    values: "We value integrity, respect, collaboration, and excellence. These principles guide our actions and decisions every day.",
    history: "Founded in 1985, St. Lassalle started as a small community school with a passion for innovative education. Our founders envisioned a place where technology and tradition could blend to create a unique learning experience.\n\nOver the decades, we have grown into a leading institution, known for our academic achievements, strong community involvement, and commitment to student success. We continually adapt to the changing educational landscape while holding firm to our founding principles.",
    historyImage: "https://placehold.co/600x400.png"
};

export async function getAboutUsContent(): Promise<AboutUsContent> {
  try {
    const fileContent = await fs.readFile(aboutUsContentFilePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return defaultAboutUsContent;
    }
    throw error;
  }
}

const aboutUsSchema = z.object({
  mission: z.string().min(10, 'Mission statement is required.'),
  vision: z.string().min(10, 'Vision statement is required.'),
  values: z.string().min(10, 'Values statement is required.'),
  history: z.string().min(20, 'History is required.'),
});

const aboutUsImageSchema = z.object({
    historyImage: z.instanceof(File).refine((file) => file.size > 0, 'Image is required.'),
});


export async function updateAboutUsContentAction(prevState: any, formData: FormData) {
  const validatedFields = aboutUsSchema.safeParse({
    mission: formData.get('mission'),
    vision: formData.get('vision'),
    values: formData.get('values'),
    history: formData.get('history'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    const currentContent = await getAboutUsContent();
    const newContent: AboutUsContent = { ...currentContent, ...validatedFields.data };
    
    const dataDir = path.dirname(aboutUsContentFilePath);
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(aboutUsContentFilePath, JSON.stringify(newContent, null, 2));
    
    revalidatePath('/about');
    return { message: 'About Us content updated successfully!', errors: {} };
  } catch (error) {
    console.error('Failed to update About Us content:', error);
    return { message: 'Failed to update content.', errors: {} };
  }
}

export async function updateAboutUsImageAction(prevState: any, formData: FormData) {
    const validatedFields = aboutUsImageSchema.safeParse({
        historyImage: formData.get('historyImage'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed.",
        };
    }

    const { historyImage } = validatedFields.data;

    try {
        await fs.mkdir(UPLOAD_DIR, { recursive: true });

        const buffer = Buffer.from(await historyImage.arrayBuffer());
        const filename = `history-${Date.now()}-${historyImage.name}`;
        await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);
        
        const currentContent = await getAboutUsContent();
        const newContent: AboutUsContent = { ...currentContent, historyImage: `/uploads/${filename}` };

        await fs.writeFile(aboutUsContentFilePath, JSON.stringify(newContent, null, 2));

        revalidatePath('/about');
        return { message: 'History image updated successfully!', errors: {} };
    } catch (error) {
        console.error('Failed to update history image:', error);
        return { message: 'Failed to update image.', errors: {} };
    }
}
