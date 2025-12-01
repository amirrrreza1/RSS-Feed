"use client";

import { useMemo, useState } from "react";
import type { FeedItem, Topic } from "@/Lib/feed";
import { ALL_TOPICS } from "@/Lib/feed";
import { FeedItemCard } from "./FeedItemCard";
import { TopicFilterBar } from "./TopicFilterBar";

type Props = {
  initialItems: FeedItem[];
};

export default function FeedPage({ initialItems }: Props) {
  const [selectedTopics, setSelectedTopics] = useState<Topic[]>(ALL_TOPICS);
  const [allSelected, setAllSelected] = useState<boolean>(true);

  const filteredItems = useMemo(() => {
    if (allSelected) return initialItems;
    if (selectedTopics.length === 0) return [];
    return initialItems.filter((item) => selectedTopics.includes(item.topic));
  }, [initialItems, allSelected, selectedTopics]);

  function handleSelectAll() {
    setSelectedTopics(ALL_TOPICS);
    setAllSelected(true);
  }

  function handleToggleTopic(topic: Topic) {
    let next: Topic[];

    if (allSelected) {
      next = [topic];
    } else if (selectedTopics.includes(topic)) {
      next =
        selectedTopics.length === 1
          ? selectedTopics
          : selectedTopics.filter((t) => t !== topic);
    } else {
      next = [...selectedTopics, topic];
    }

    setSelectedTopics(next);
    setAllSelected(next.length === ALL_TOPICS.length);
  }

  return (
    <main className="min-h-screen bg-primary-black text-slate-50">
      <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Feed
            </h1>
          </div>

          <TopicFilterBar
            selectedTopics={selectedTopics}
            allSelected={allSelected}
            onSelectAll={handleSelectAll}
            onToggleTopic={handleToggleTopic}
          />
        </header>

        {filteredItems.length === 0 && (
          <p className="text-sm text-red-400 text-center mt-20">
            No items loaded. Try enabling more topics or check the server
            console for feed/network errors.
          </p>
        )}

        <ul className="space-y-3">
          {filteredItems.map((item) => (
            <FeedItemCard key={item.link} item={item} />
          ))}
        </ul>
      </div>
    </main>
  );
}
