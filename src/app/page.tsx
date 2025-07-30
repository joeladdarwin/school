import React from 'react';
import { HomePageContent } from '@/components/home-page-content';

export default async function Home() {
  const welcomeMessage = "Welcome to St. Lassalle Thoothukudi! We're dedicated to fostering a vibrant learning community where students can achieve their full potential through academic excellence, a vibrant community, and innovative programs.";

  return <HomePageContent welcomeMessage={welcomeMessage} />;
}
