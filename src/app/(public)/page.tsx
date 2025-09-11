import React from 'react';
import { HomePageContent } from '@/components/home-page-content';
import { getWelcomeMessage, getBannerImages, getAnnouncements, getSchoolName } from '@/lib/actions';
import type { Announcement } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [welcomeMessage, bannerImages, allAnnouncements, schoolName] = await Promise.all([
    getWelcomeMessage(),
    getBannerImages(),
    getAnnouncements(),
    getSchoolName(),
  ]);

  const announcements = allAnnouncements.filter(a => a.target === 'Everyone');

  return <HomePageContent welcomeMessage={welcomeMessage} bannerImages={bannerImages} announcements={announcements} schoolName={schoolName} />;
}
