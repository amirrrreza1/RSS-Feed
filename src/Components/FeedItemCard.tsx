import type { FeedItem } from "@/Lib/feed";
import { formatDate } from "@/Lib/feed";
import { TopicBadge } from "./TopicBadge";

type Props = {
  item: FeedItem;
};

export function FeedItemCard({ item }: Props) {
  return (
    <li>
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/40 px-4 py-3 transition hover:border-slate-500/70 hover:bg-slate-900/80"
      >
        <div className="mb-1.5 flex items-center justify-between gap-3 text-[0.7rem] text-slate-400">
          <span className="truncate">{item.source}</span>
          <span className="shrink-0">{formatDate(item.pubDate)}</span>
        </div>

        <h3 className="text-sm font-semibold leading-snug text-slate-50 group-hover:text-sky-100 group-hover:underline underline-offset-4">
          {item.title}
        </h3>

        {item.summary && (
          <p className="mt-1 text-xs leading-relaxed text-slate-300 line-clamp-3">
            {item.summary}
          </p>
        )}

        <div className="mt-2 flex items-center justify-between text-[0.7rem] text-slate-400">
          <TopicBadge topic={item.topic} />
          <span className="opacity-0 transition group-hover:opacity-100">
            open article
          </span>
        </div>
      </a>
    </li>
  );
}
