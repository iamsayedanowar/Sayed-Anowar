import { Suspense } from "react";
import type { Metadata } from "next";

import { X_HANDLE } from "@/config/site";
import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading";
import { PostList } from "@/features/blog/components/post-list";
import { PostListWithSearch } from "@/features/blog/components/post-list-with-search";
import { PostSearchInput } from "@/features/blog/components/post-search-input";
import { getBlogPosts } from "@/features/doc/data/documents";
import { USER } from "@/features/portfolio/data/user";

export const metadata: Metadata = {
  title: `Blog - ${USER.displayName}`,
  description: "Stories, milestones, and things I learn along the way.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    url: "/blog",
    type: "website",
    images: {
      url: USER.ogImage,
      width: 1200,
      height: 630,
      alt: `Blog - ${USER.displayName}`,
    },
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [USER.ogImage],
  },
};

export default function Page() {
  const allPosts = getBlogPosts().map(({ slug, metadata }) => ({
    slug,
    metadata,
  }));

  return (
    <div className="min-h-svh">
      <PageHeading>
        <PageHeadingTagline>Blog</PageHeadingTagline>
        <PageHeadingTitle>
          Stories, milestones, and things I learn along the way.
        </PageHeadingTitle>
      </PageHeading>

      <div className="h-4" />

      <div className="screen-line-top screen-line-bottom -mx-px p-2">
        <Suspense
          fallback={
            <div className="flex h-9 w-full rounded-lg border border-input dark:bg-input/30" />
          }
        >
          <PostSearchInput />
        </Suspense>
      </div>

      <Suspense fallback={<PostList posts={allPosts} />}>
        <PostListWithSearch posts={allPosts} />
      </Suspense>

      <div className="h-4" />
    </div>
  );
}
