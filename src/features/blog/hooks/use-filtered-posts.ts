import type { DocSummary } from "@/features/doc/types/document";

import { useSearchQuery } from "./use-search-query";

const normalize = (text: string) => text.toLowerCase().replaceAll(" ", "");

const matchesQuery = (post: DocSummary, normalizedQuery: string) => {
  const normalizedTitle = normalize(post.metadata.title);
  const normalizedDescription = normalize(post.metadata.description);

  return (
    normalizedTitle.includes(normalizedQuery) ||
    normalizedDescription.includes(normalizedQuery)
  );
};

export const searchPosts = (posts: DocSummary[], query: string | null) => {
  if (!query) return posts;

  const normalizedQuery = normalize(query);
  return posts.filter((post) => matchesQuery(post, normalizedQuery));
};

export function useFilteredPosts(posts: DocSummary[]) {
  const { query } = useSearchQuery();
  return searchPosts(posts, query);
}
