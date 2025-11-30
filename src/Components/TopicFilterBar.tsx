"use client";

import type { Topic } from "@/Lib/feed";
import { ALL_TOPICS } from "@/Lib/feed";

type Props = {
  selectedTopics: Topic[];
  allSelected: boolean;
  onSelectAll: () => void;
  onToggleTopic: (topic: Topic) => void;
};

const LABELS: Record<Topic, string> = {
  frontend: "Frontend",
  backend: "Backend",
  ai: "AI / ML",
  design: "Design / UX",
};

export function TopicFilterBar({
  selectedTopics,
  allSelected,
  onSelectAll,
  onToggleTopic,
}: Props) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-slate-700 bg-secondary-pink p-1 text-[0.7rem]">
      <button
        type="button"
        onClick={onSelectAll}
        className={`rounded-full font-bold cursor-pointer px-3 py-1 transition ${
          allSelected
            ? "bg-slate-50 text-slate-900"
            : "text-primary-black hover:bg-secondary-black/40"
        }`}
      >
        All
      </button>

      {ALL_TOPICS.map((topic) => {
        const active = !allSelected && selectedTopics.includes(topic);
        return (
          <button
            key={topic}
            type="button"
            onClick={() => onToggleTopic(topic)}
            className={`rounded-full font-bold cursor-pointer px-3 py-1 transition ${
              active
                ? "bg-slate-50 text-slate-900"
                : "text-primary-black hover:bgq-secondary-black/40"
            }`}
          >
            {LABELS[topic]}
          </button>
        );
      })}
    </div>
  );
}
