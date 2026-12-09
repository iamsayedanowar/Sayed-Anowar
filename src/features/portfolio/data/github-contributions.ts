import "server-only";

import { GITHUB_USERNAME } from "@/config/site";
import { getCachedContributions } from "@/registry/components/github-contributions/lib/get-cached-contributions";

export async function getGitHubContributions() {
  try {
    return await getCachedContributions(GITHUB_USERNAME);
  } catch {
    return [];
  }
}
