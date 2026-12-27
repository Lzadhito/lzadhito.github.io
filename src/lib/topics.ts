/** The groves of the home page, in the order they stand. Add a topic here to allow it in front matter. */
export const TOPICS = ["Faith and character", "Money and work", "People and patience", "Learning and time"] as const;
export const NOTES = "Notes";

export type Topic = (typeof TOPICS)[number];

type Groupable = { data: { topic?: Topic; pubDate: Date } };

/** Posts by topic, newest first, "Notes" (no topic) last, empty topics dropped. */
export function groupByTopic<T extends Groupable>(posts: T[]): { name: string; posts: T[] }[] {
  const sorted = [...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return [...TOPICS, NOTES]
    .map((name) => ({ name, posts: sorted.filter((p) => (p.data.topic ?? NOTES) === name) }))
    .filter((g) => g.posts.length > 0);
}
