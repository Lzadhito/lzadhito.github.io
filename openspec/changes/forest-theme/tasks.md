# Tasks

## 1. Topics

- [x] 1.1 Add `src/lib/topics.ts` with the ordered topics and a grouping function (newest first, "Notes" last, empty topics dropped); verify with unit tests for order, a missing topic and an empty topic.
- [x] 1.2 Add the optional `topic` enum to `src/content.config.ts` and the topic from design.md to all 12 posts, changing nothing else in them; verify `npm run build` passes, and that a misspelled topic fails the build naming the post.
- [x] 1.3 Add a composer test that a post's `topic` survives fetch and re-save; verify it passes.

## 2. Forest drawing

- [x] 2.1 Add `src/lib/forest.ts` with the word count, tree size, pine, cabin and seeded background layers; verify with unit tests that height grows with words, 7 and 5,000 words stay inside the scene, a protected post has no count, and output is identical between runs.
- [x] 2.2 Add grove and background components that render the SVG with `aria-hidden="true"` and CSS variable colors; verify 1 to 5 posts in a grove render without neighbors covering each other.

## 3. Shared theme

- [x] 3.1 Install `@fontsource-variable/hanken-grotesk`, load it for public pages and drop the Atkinson preloads from `BaseHead.astro`; verify public pages use the new font and `/write` still shows Atkinson.
- [x] 3.2 Put the light and dark palettes in `src/styles/global.css` and remap the existing color variables; verify text contrast is at least 4.5:1 in both themes.
- [x] 3.3 Restyle `Header.astro` (name, Topics, By date, RSS) and `Footer.astro` (copyright, LinkedIn); verify both fit at 360px wide with no wrapping or sideways scroll.
- [x] 3.4 Replace hard-coded colors in `PasswordGate`, `LoveButton` and `ShareStory` with theme variables, leaving scripts and markup hooks unchanged; verify the existing tests pass and all three are readable in dark.

## 4. Pages

- [x] 4.1 Rebuild `src/pages/index.astro` as introduction, forest, groves and key; verify against `1-forest-home.png` at 1440px and the phone mockups at 390px, in light and dark.
- [x] 4.2 Restyle the by-date archive with year headings and a lock on protected posts; verify all 12 posts are listed.
- [x] 4.3 Restyle `BlogPost.astro` and add the forest strip with up to three posts from the same grove; verify the Love and Share buttons keep their position after the content, and that the current post is not listed.

## 5. Integration check

- [x] 5.1 Run `npm test` and `npm run build`; verify both pass, and that the post URLs and RSS items match a build of `master`.
- [x] 5.2 In a browser, check the home page, archive, a normal post and a protected post at 360px, 390px, 768px and 1440px in light and dark; verify there is no sideways scroll or console error, the Share dialog opens, and the password form rejects a wrong password.
