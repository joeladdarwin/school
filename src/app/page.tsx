import React from 'react';
import { HomePageContent } from '@/components/home-page-content';
import { getWelcomeMessage } from '@/lib/actions';

export default async function Home() {
  const welcomeMessage = await getWelcomeMessage();

  return <HomePageContent welcomeMessage={welcomeMessage} />;
}
