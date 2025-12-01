import Parser from "rss-parser";

export type Topic = "frontend" | "backend" | "ai" | "design";

export type FeedConfig = {
  url: string;
  topic: Topic;
  label: string;
};

export type FeedItem = {
  source: string;
  title: string;
  link: string;
  pubDate?: string;
  summary?: string;
  topic: Topic;
};

export const FEEDS: FeedConfig[] = [
  {
    url: "https://www.smashingmagazine.com/feed/",
    topic: "frontend",
    label: "Smashing Magazine",
  },
  {
    url: "https://tympanus.net/codrops/feed",
    topic: "frontend",
    label: "Codrops",
  },
  {
    url: "https://blog.logrocket.com/feed",
    topic: "frontend",
    label: "LogRocket Blog",
  },
  {
    url: "http://www.martinfowler.com/feed.atom",
    topic: "backend",
    label: "Martin Fowler",
  },
  {
    url: "https://stripe.com/blog/feed.rss",
    topic: "backend",
    label: "Stripe Blog",
  },
  {
    url: "https://medium.com/feed/netflix-techblog",
    topic: "backend",
    label: "Netflix TechBlog",
  },
  {
    url: "https://machinelearningmastery.com/feed/",
    topic: "ai",
    label: "Machine Learning Mastery",
  },
  {
    url: "http://googleaiblog.blogspot.com/atom.xml",
    topic: "ai",
    label: "Google AI Blog",
  },
  {
    url: "https://huggingface.co/blog/feed.xml",
    topic: "ai",
    label: "Hugging Face Blog",
  },
  {
    url: "https://towardsdatascience.com/feed",
    topic: "ai",
    label: "Towards Data Science",
  },
  {
    url: "https://www.nngroup.com/feed/rss/",
    topic: "design",
    label: "Nielsen Norman Group",
  },
  {
    url: "https://uxstudioteam.com/ux-blog/feed/",
    topic: "design",
    label: "UX Studio Team",
  },
  {
    url: "https://uxdesign.cc/feed",
    topic: "design",
    label: "UX Collective",
  },
];

export const ALL_TOPICS: Topic[] = ["frontend", "backend", "ai", "design"];

const ITEMS_PER_FEED = 10;
const FEED_TIMEOUT_MS = 10000;

const parser = new Parser({
  requestOptions: {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; DevFeed/1.0; +https://example.com/devfeed)",
      Accept: "application/rss+xml, application/xml, text/xml, */*;q=0.8",
    },
  },
});

async function parseFeedWithTimeout(url: string) {
  const timeoutPromise = new Promise<never>((_, reject) => {
    const id = setTimeout(() => {
      clearTimeout(id);
      reject(new Error(`Timeout after ${FEED_TIMEOUT_MS}ms`));
    }, FEED_TIMEOUT_MS);
  });

  return Promise.race([parser.parseURL(url), timeoutPromise]);
}

export async function fetchFeedItems(): Promise<FeedItem[]> {
  const all: FeedItem[] = [];

  await Promise.all(
    FEEDS.map(async (config) => {
      try {
        const feed = await parseFeedWithTimeout(config.url);
        const sourceTitle = feed.title || config.label;

        const items = (feed.items ?? []).slice(0, ITEMS_PER_FEED);

        for (const item of items) {
          if (!item.link || !item.title) continue;

          all.push({
            source: sourceTitle,
            topic: config.topic,
            title: item.title,
            link: item.link,
            pubDate: item.pubDate || item.isoDate,
            summary: item.contentSnippet || item.content || "",
          });
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : String(err ?? "Unknown error");
        console.warn(`Failed to fetch feed ${config.url}: ${message}`);
      }
    })
  );

  all.sort((a, b) => {
    const da = a.pubDate ? new Date(a.pubDate).getTime() : 0;
    const db = b.pubDate ? new Date(b.pubDate).getTime() : 0;
    return db - da;
  });

  return all;
}

export function formatDate(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-GB", {
    dateStyle: "short",
    timeStyle: "short",
  });
}
