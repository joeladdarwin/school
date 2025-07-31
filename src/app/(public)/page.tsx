
import React from 'react';
import { HomePageContent } from '@/components/home-page-content';
import { getWelcomeMessage, getBannerImages } from '@/lib/actions';

export default async function Home() {
  const welcomeMessage = await getWelcomeMessage();
  const bannerImages = await getBannerImages();

  return <HomePageContent welcomeMessage={welcomeMessage} bannerImages={bannerImages} />;
}
