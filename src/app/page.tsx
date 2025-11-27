import { fetchFeedItems } from "@/Lib/feed";
import FeedPage from "@/Components/FeedPage";

export const dynamic = "force-dynamic";

export default async function Page() {
  const items = await fetchFeedItems();
  return <FeedPage initialItems={items} />;
}
