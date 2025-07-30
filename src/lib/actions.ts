"use server";

import { z } from "zod";
import { generateEventDescription } from "@/ai/flows/generate-event-description";
import { revalidatePath } from "next/cache";

const eventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  date: z.string().min(1, "Date is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

export async function generateDescriptionAction(title: string) {
  if (!title) {
    return { error: "Title is required to generate a description." };
  }
  try {
    const result = await generateEventDescription({ eventTitle: title });
    return { description: result.eventDescription };
  } catch (error) {
    console.error(error);
    return { error: "Failed to generate description." };
  }
}

export async function addEventAction(prevState: any, formData: FormData) {
  const validatedFields = eventSchema.safeParse({
    title: formData.get("title"),
    date: formData.get("date"),
    description: formData.get("description"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  // In a real app, you would save this data to a database.
  console.log("New Event Submitted:", validatedFields.data);
  
  // Revalidate the news page to show the new event if it were a real database
  revalidatePath("/news");

  return {
    message: `Event "${validatedFields.data.title}" added successfully!`,
    errors: {},
  };
}
