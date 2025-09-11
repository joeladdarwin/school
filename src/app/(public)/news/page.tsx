import { getEvents } from "@/lib/actions";
import { NewsPageContent } from "@/components/news-page-content";

export default async function NewsPage() {
    const events = await getEvents();
    return <NewsPageContent events={events} />;
}
