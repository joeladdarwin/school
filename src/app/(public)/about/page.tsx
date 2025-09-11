
import { AboutPageContent } from '@/components/about-page-content';
import { getAboutUsContent } from '@/lib/actions';

export default async function AboutPage() {
    const content = await getAboutUsContent();
    return <AboutPageContent content={content} />;
}
