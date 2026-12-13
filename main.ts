// Entry for make.fun's "Boost make.fun's newest posts on X" bounty.
// The work is the four quote posts on X listed in POSTS.json, each
// quoting a different @makefunai post and carrying the play code.
// This program just reads that list back and prints it, so the entry
// is self-describing when the harness runs it.
import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

function loadPosts(path: string): string[] {
  const raw = readFileSync(path, "utf8");
  const parsed = JSON.parse(raw) as PostsFile;
  if (!Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  return parsed.posts;
}

function main(): void {
  const posts = loadPosts(new URL("./POSTS.json", import.meta.url).pathname);
  console.log(`Boosting @makefunai with ${posts.length} quote posts:`);
  for (const [index, url] of posts.entries()) {
    console.log(`${index + 1}. ${url}`);
  }
}

main();
