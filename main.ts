/**
 * make.fun — Boost make.fun's newest posts on X
 *
 * Standard-library-only Node.js 22 helper.
 * Validates the public X post URLs listed in POSTS.json and prints a
 * submission-ready JSON payload. It does not access X, like posts, publish
 * posts, or submit anything to make.fun.
 *
 * Run: node --experimental-strip-types main.ts
 */
import { readFile } from "node:fs/promises";

type PostEntry = {
  url: string;
  targetPostUrl?: string;
};

const POSTS_FILE = new URL("./POSTS.json", import.meta.url);
const X_POST_URL = /^https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+(?:\?.*)?$/;

async function main(): Promise<void> {
  let entries: PostEntry[];

  try {
    entries = JSON.parse(await readFile(POSTS_FILE, "utf8")) as PostEntry[];
  } catch (error) {
    console.error("Could not read POSTS.json:", error);
    process.exitCode = 1;
    return;
  }

  if (!Array.isArray(entries)) {
    console.error("POSTS.json must contain a JSON array.");
    process.exitCode = 1;
    return;
  }

  if (entries.length > 4) {
    console.error("The bounty allows at most four of your own X posts.");
    process.exitCode = 1;
    return;
  }

  const seen = new Set<string>();
  const errors: string[] = [];

  entries.forEach((entry, index) => {
    const label = `POSTS.json[${index}]`;
    if (!entry || typeof entry.url !== "string" || !X_POST_URL.test(entry.url)) {
      errors.push(`${label}.url must be a public X status URL.`);
      return;
    }
    if (seen.has(entry.url)) errors.push(`${label}.url is duplicated.`);
    seen.add(entry.url);

    if (entry.targetPostUrl !== undefined &&
        (typeof entry.targetPostUrl !== "string" || !X_POST_URL.test(entry.targetPostUrl))) {
      errors.push(`${label}.targetPostUrl must be a public X status URL when provided.`);
    }
  });

  if (errors.length) {
    console.error("Validation failed:");
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
    return;
  }

  console.log(JSON.stringify({ posts: entries.map(({ url }) => url) }, null, 2));
  console.log(`Validated ${entries.length} X post URL(s). Remember: each must quote/reply to a different eligible @makefunai post, include your make.fun play code and make.fun/@makefunai in its own text, and the same X account must like each original make.fun post.`);
}

await main();
