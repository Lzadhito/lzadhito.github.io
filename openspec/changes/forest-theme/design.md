# Design

## Context

Astro 7 static site with Tailwind 4. Colors are spread over `src/styles/global.css` (`--accent`, `--gray*`, `--color-base-*`), hard-coded hex values in `BlogPost.astro`, and Tailwind gray classes in components. There is no dark theme on public pages. `src/design/tokens.css` is marked as generated from a DESIGN.md that is not in the repository, and nothing imports it.

A protected post's `body` is ciphertext, so its length says nothing useful. The composer keeps unknown front matter keys in `extra` and writes them back (`toMarkdown` in `src/composer/github.ts`), so a hand-added `topic` should survive a composer edit.

`/write` has its own inline styles and doesn't load `global.css`.

The approved mockups are the visual reference: `1-forest-home.png` and `1-forest-post-and-mobile.png`, with their generator `build2.mjs` (the `/* forest */` section). They are in the project's shared files under `theme-mockups/`, not in this repository. The values needed are repeated below.

## Goals / Non-Goals

**Goals:** match the approved mockup; draw everything at build time; need no upkeep when a post is published.

**Non-Goals:** animation, client-side JavaScript for the forest, per-topic pages.

## Decisions

### Draw the forest as inline SVG at build time
Pure functions in `src/lib/forest.ts` return SVG markup, and Astro components render it. This needs no client JavaScript, takes colors from CSS variables, and can be unit tested. An image per post was rejected because it would need drawing by hand, and canvas because it needs JavaScript and can't follow the theme by CSS alone.

### Geometry
- Grove viewBox is `0 0 300 384` with the ground at y=380. Posts sit at evenly spaced centers; three posts use x = 55, 150, 245. With four or five, scale tree and cabin widths down so neighbors don't cover each other.
- Tree height is `46 + min(words, 800) / 800 * 265`, and width is `44 + min(words, 800) / 800 * 66`. The cap keeps one long post from flattening the rest.
- A pine is `max(2, round(height / 42))` overlapping tiers, each with a lit left half and a shaded right half, on a short trunk.
- Two paler layers of background pines sit behind the groves. Their positions come from a fixed seed, so builds are reproducible. Their trunks use the layer's own color, and each layer has a solid ground band so no gap shows above the floor.

### Word count
Strip front matter and count whitespace-separated words in `body`. Protected posts return no count.

### Topics are a fixed list in one file
`src/lib/topics.ts` exports the ordered list. `content.config.ts` validates `topic` with an optional enum built from it. An enum catches typos at build time, which free text wouldn't. Optional matters because the composer doesn't write `topic`, and a required field would break the deploy of every new post.

| Topic | Posts (file name) |
| --- | --- |
| Faith and character | `being-an-aaleem-is-not-a-requirement-for-hijab`, `speak-your-intention`, `2026-09-27-test` |
| Money and work | `2026-10-07-poor-but-make-sense`, `2026-10-28-businessmen-mentality`, `prepare-the-room-for-incidents` |
| People and patience | `2026-11-17-talk-to-them-even-if-you-can-t-sign`, `choose-your-patience`, `sayang-maukah-kita-berhenti-sejenak` |
| Learning and time | `2026-12-07-all-good-things-take-time`, `2026-10-11-twist-of-the-exaggerated-lore`, `summarizing-books` |

### Colors are CSS variables with a `prefers-color-scheme` override
Put them in `global.css` and point the existing `--accent`, `--gray*` and `--color-base-*` names at the new palette, so components that already use them follow along. Leave `src/design/tokens.*` alone, since it is generated and unused. No theme switch: the mockup has none, and following the device needs no script.

| Role | Light | Dark |
| --- | --- | --- |
| background | `#e6efd6` | `#0c1f18` |
| text | `#14291b` | `#e8f2e0` |
| secondary text | `#4b6350` | `#9db8a3` |
| accent | `#2f6b00` | `#8ccb6a` |
| far trees / near trees | `#c6d9b4` / `#a3c08f` | `#12291f` / `#183629` |
| pine lit / shaded | `#2f6d3c` / `#1c4c2b` | `#2f6a43` / `#214f33` |
| trunk | `#4b3524` | `#2b2018` |
| forest floor | `#12331f` | `#07140e` |
| floor text / secondary | `#eef5e2` / `#a5c0a5` | same |
| cabin wall lit / shaded | `#a8683a` / `#8a5230` | `#6d4428` / `#54341f` |
| cabin roof / window | `#3b2519` / `#ffce4a` | `#1e130d` / `#ffce4a` |

### Typeface
Hanken Grotesk variable, self-hosted from `@fontsource-variable/hanken-grotesk`. Titles are about 64px on the home page and 50px on posts (40px on phones) at weight 750. Post text is 19px with 1.7 line height in a 660px column (18px on phones). `BaseHead.astro` stops preloading Atkinson, but `public/fonts/atkinson-*` stays because `/write` uses it.

### Layout
Groves are one CSS grid row on desktop, inside a 1240px container with the floor color running to both screen edges. Below 700px they stack. `main` in `global.css` is limited to 720px, so the home page opts out of that width and the archive and posts keep a reading column.

## Risks / Trade-offs

- [Every new composer post lands in "Notes" until a topic is added by hand] → It still publishes and displays correctly. A topic picker in the composer is a natural follow-up.
- [Unlayered element styles in `global.css`, such as `h1` and `img`, override Tailwind utilities] → Style new components with scoped CSS and check headings against the mockup.
- [Unlocked protected text is inserted by script, so scoped styles don't reach it] → Keep post body styles global, as they are now.
- [The topic assignments are a guess by the designer] → The author can change one front matter line per post.

## Migration Plan

A merge to `master` deploys the site automatically. Build on a branch and open a pull request for the author to review first. To roll back, revert the merge.
