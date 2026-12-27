# Proposal

## Why

The blog still looks close to its starter template, and the home page shows only a flat list of recent posts. The author chose a "Forest" look: green, illustrated, and generated from the posts themselves.

## What Changes

- The home page becomes a forest scene. Each post is a pine tree whose height follows its length, and each password-protected post is a cabin with a lit window.
- Posts on the home page are grouped into topic groves, with their titles listed on the dark forest floor below the trees.
- Posts gain an optional `topic` front matter field, and the 12 existing posts are assigned one. A post without a topic still appears, in a grove named "Notes".
- Post pages, the by-date archive, the header and the footer take the same palette and typeface. A post page ends with a forest strip and links to other posts in its grove.
- The public site gains a dark theme that follows the reader's device setting.
- Post URLs, RSS, Love, Share and password unlocking keep working as they do today.

Out of scope: the `/write` composer (including a topic picker), the Instagram story card, a manual theme switch, the domain move, and any edits to post text or titles.

## Capabilities

### New Capabilities
- `forest-home`: how the home page represents posts as a forest and groups them by topic.
- `site-theme`: the look shared by all public pages, in light and dark, and the related-posts ending of a post page.

### Modified Capabilities
<!-- none: post-actions keeps its position and behavior requirements -->

## Impact

- Pages and layouts: `src/pages/index.astro`, `src/pages/blog/index.astro`, `src/pages/blog/[...slug].astro`, `src/layouts/*.astro`.
- Components: `Header`, `Footer`, `PostList`, `BaseHead`, plus color-only changes in `PasswordGate`, `LoveButton` and `ShareStory`.
- Styles: `src/styles/global.css`.
- Content: `src/content.config.ts` and one new front matter line in each post.
- Dependencies: one self-hosted font package, `@fontsource-variable/hanken-grotesk`.
