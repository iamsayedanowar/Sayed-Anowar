"use client";

import type { DocSummary } from "@/features/doc/types/document";

import { useFilteredPosts } from "../hooks/use-filtered-posts";
import { PostList } from "./post-list";

export function PostListWithSearch({ posts }: { posts: DocSummary[] }) {
  const filteredPosts = useFilteredPosts(posts);
  return <PostList posts={filteredPosts} />;
}
