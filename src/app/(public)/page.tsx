import React from 'react';
import { HomePageContent } from '@/components/home-page-content';
import { getWelcomeMessage, getBannerImages, getAnnouncements } from '@/lib/actions';
import type { Announcement } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const welcomeMessage = await getWelcomeMessage();
  const bannerImages = await getBannerImages();
  const allAnnouncements = await getAnnouncements();
  const announcements = allAnnouncements.filter(a => a.target === 'Everyone');

  return <HomePageContent welcomeMessage={welcomeMessage} bannerImages={bannerImages} announcements={announcements} />;
}

    