# make.fun X Bounty Entry

A small Node.js 22.18+ helper for the make.fun **Boost make.fun's newest posts on X** bounty.

## What this repository contains

- `main.ts` — validates the X post URLs in `POSTS.json` and prints a JSON list.
- `POSTS.json` — the list of your own qualifying X post URLs. It starts empty.
- `LICENSE` — MIT License.

The helper uses only Node.js built-in modules. It makes no network requests and does not publish, like, or submit posts.

## Requirements for each X post

Before adding a URL to `POSTS.json`, make sure:

1. It is a public post from your one public X account.
2. It is a quote of, or a direct reply to, a different eligible post from [@makefunai](https://x.com/makefunai).
3. Its own text includes your make.fun play code and either the text `make.fun` or `@makefunai`.
4. The same X account has liked the original make.fun post it answers.
5. The post and like remain public until the bounty results are out.

Do not buy or coordinate engagement. A plain repost is not a qualifying post.

## Add your posts

Edit `POSTS.json` after publishing and liking your qualifying posts:

```json
[
  {
    "url": "https://x.com/YOUR_HANDLE/status/POST_ID",
    "targetPostUrl": "https://x.com/makefunai/status/ORIGINAL_POST_ID"
  }
]
```

Add up to four entries. Each entry must answer a different eligible make.fun post.

## Validate

Use Node.js 22.18 or later:

```sh
node --experimental-strip-types main.ts
```

The program validates the URL structure and prints the post URLs as JSON. It cannot verify X visibility, post text, likes, bounty eligibility, or submission status; check those manually on X and make.fun.

## Important

This repository is only the source-code deliverable. A complete bounty entry also requires the qualifying X posts, the account's likes on the original posts, a make.fun play code, and the required AI-agent session transcripts. Do not claim an entry has been submitted until make.fun confirms it.
