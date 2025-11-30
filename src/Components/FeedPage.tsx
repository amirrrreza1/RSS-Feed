"use client";

import { useMemo, useState } from "react";
import type { FeedItem, Topic } from "@/Lib/feed";
import { ALL_TOPICS } from "@/Lib/feed";
import { FeedItemCard } from "./FeedItemCard";
import { TopicFilterBar } from "./TopicFilterBar";

type Props = {
  initialItems: FeedItem[];
};

const ITEMS_PER_PAGE = 20;

export default function FeedPage({ initialItems }: Props) {
  const [selectedTopics, setSelectedTopics] = useState<Topic[]>(ALL_TOPICS);
  const [allSelected, setAllSelected] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);

  const filteredItems = useMemo(() => {
    if (allSelected) return initialItems;
    if (selectedTopics.length === 0) return [];
    return initialItems.filter((item) => selectedTopics.includes(item.topic));
  }, [initialItems, allSelected, selectedTopics]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / ITEMS_PER_PAGE)
  );

  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, filteredItems.length);

  const pageItems = useMemo(
    () => filteredItems.slice(startIndex, endIndex),
    [filteredItems, startIndex, endIndex]
  );

  function handleSelectAll() {
    setSelectedTopics(ALL_TOPICS);
    setAllSelected(true);
    setPage(1);
  }

  function handleToggleTopic(topic: Topic) {
    let next: Topic[];

    if (allSelected) {
      next = [topic];
    } else if (selectedTopics.includes(topic)) {
      if (selectedTopics.length === 1) {
        next = selectedTopics;
      } else {
        next = selectedTopics.filter((t) => t !== topic);
      }
    } else {
      next = [...selectedTopics, topic];
    }

    setSelectedTopics(next);
    setAllSelected(next.length === ALL_TOPICS.length);
    setPage(1);
  }

  function goToPrevPage() {
    setPage((p) => Math.max(1, p - 1));
  }

  function goToNextPage() {
    setPage((p) => Math.min(totalPages, p + 1));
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

        {0 === filteredItems.length && (
          <p className="text-sm text-red-400 text-center mt-20">
            No items loaded. Try enabling more topics or check the server
            console for feed/network errors.
          </p>
        )}

        <ul className="space-y-3">
          {pageItems.map((item) => (
            <FeedItemCard key={item.link} item={item} />
          ))}
        </ul>

        {filteredItems.length > 0 && (
          <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>
              Showing
              <span className="font-semibold text-slate-200 mx-1">
                {startIndex + 1}
              </span>
              to
              <span className="font-semibold text-slate-200 mx-1">{endIndex}</span>
              of
              <span className="font-semibold text-slate-200 mx-1">
                {filteredItems.length}
              </span>
              items
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrevPage}
                disabled={page === 1}
                className={`rounded-full text-white border border-primary-pink px-3 py-1 transition ${
                  page === 1
                    ? "opacity-50"
                    : "hover:bg-secondary-pink/30 cursor-pointer"
                }`}
              >
                Prev
              </button>

              <span>
                Page
                <span className="font-semibold text-slate-200 mx-1">{page}</span> 
                of
                <span className="font-semibold text-slate-200 mx-1">
                  {totalPages}
                </span>
              </span>

              <button
                type="button"
                onClick={goToNextPage}
                disabled={page === totalPages}
                className={`rounded-full text-white border border-primary-pink px-3 py-1 transition ${
                  page === totalPages
                    ? "opacity-50"
                    : "hover:bg-secondary-pink/30 cursor-pointer"
                }`}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
