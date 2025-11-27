import type { Topic } from "@/Lib/feed";

const TOPIC_STYLES: Record<Topic, { label: string; classes: string }> = {
  frontend: {
    label: "Frontend",
    classes: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  },
  backend: {
    label: "Backend",
    classes: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  },
  ai: {
    label: "AI / ML",
    classes: "bg-sky-500/10 text-sky-300 border-sky-500/30",
  },
  design: {
    label: "Design / UX",
    classes: "bg-pink-500/10 text-pink-300 border-pink-500/30",
  },
};

type Props = {
  topic: Topic;
};

export function TopicBadge({ topic }: Props) {
  const { label, classes } = TOPIC_STYLES[topic];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.7rem] font-medium border ${classes}`}
    >
      {label}
    </span>
  );
}
