import React from 'react';
import { HomePageContent } from '@/components/home-page-content';
import { generateWelcomeMessage } from '@/ai/flows/generate-welcome-message';

export default async function Home() {
  let welcomeMessage: string;

  try {
    const welcome = await generateWelcomeMessage({
      schoolName: 'St. Lassalle Thoothukudi',
      keyAspects: 'academic excellence, vibrant community, and innovative programs',
      targetAudience: 'prospective students and parents'
    });
    welcomeMessage = welcome.welcomeMessage;
  } catch (error) {
    console.error("Failed to generate welcome message:", error);
    // Fallback message in case of an error
    welcomeMessage = "Welcome to St. Lassalle Thoothukudi! We're dedicated to fostering a vibrant learning community where students can achieve their full potential through academic excellence, a vibrant community, and innovative programs.";
  }

  return <HomePageContent welcomeMessage={welcomeMessage} />;
}
