// The forest: SVG markup built from the posts at build time. Colors are CSS variables (see global.css),
// so the drawing follows the light/dark theme without any script.

/** A grove is drawn and listed with at most this many posts. */
export const GROVE_LIMIT = 5;

/** Words in a post. A protected post's body is ciphertext, so it has no count. */
export function wordCount(body: string | undefined, isProtected = false): number | undefined {
  if (isProtected) return undefined;
  return (body ?? "").split(/\s+/).filter(Boolean).length;
}

/** Tree size in SVG units. Capped at 800 words so one long post doesn't flatten the rest. */
export function treeSize(words: number) {
  const t = Math.min(words, 800) / 800;
  return { height: 46 + t * 265, width: 44 + t * 66 };
}

const n = (v: number) => Math.round(v * 10) / 10;

/** The tiers of a pine standing on `ground`, top tier last so it overlaps the one below. */
function tiers(x: number, ground: number, height: number, width: number) {
  const count = Math.max(2, Math.round(height / 42));
  const step = (height - height * 0.1) / count;
  const top = ground - height;
  return Array.from({ length: count }, (_, k) => count - 1 - k).map((i) => ({
    y0: top + i * step - (i ? step * 0.55 : 0),
    y1: top + (i + 1) * step,
    half: width * 0.5 * (0.3 + (0.7 * (i + 1)) / count),
    step,
  }));
}

type Tier = ReturnType<typeof tiers>[number];

/** One half of a tier, from the tip down one side to the middle of its base. side: -1 left, 1 right. */
const halfTier = (x: number, t: Tier, side: -1 | 1) =>
  `M${n(x)} ${n(t.y0)}Q${n(x + side * t.half * 0.35)} ${n(t.y1 - t.step * 0.45)} ${n(x + side * t.half)} ${n(t.y1)}` +
  `Q${n(x + side * t.half * 0.4)} ${n(t.y1 + 5)} ${n(x)} ${n(t.y1 + 3)}z`;

/** A whole tier as one outline, always wound the same way so overlapping trees don't cut holes. */
const wholeTier = (x: number, t: Tier) =>
  `M${n(x)} ${n(t.y0)}Q${n(x + t.half * 0.35)} ${n(t.y1 - t.step * 0.45)} ${n(x + t.half)} ${n(t.y1)}` +
  `Q${n(x + t.half * 0.4)} ${n(t.y1 + 5)} ${n(x)} ${n(t.y1 + 3)}` +
  `Q${n(x - t.half * 0.4)} ${n(t.y1 + 5)} ${n(x - t.half)} ${n(t.y1)}` +
  `Q${n(x - t.half * 0.35)} ${n(t.y1 - t.step * 0.45)} ${n(x)} ${n(t.y0)}z`;

const trunk = (x: number, ground: number, height: number, width: number) =>
  `M${n(x - width * 0.05)} ${n(ground - height * 0.16)}h${n(width * 0.1)}V${ground + 6}h${n(-width * 0.1)}z`;

export function pine(x: number, ground: number, height: number, width: number): string {
  const halves = tiers(x, ground, height, width)
    .map((t) => `<path d="${halfTier(x, t, -1)}" fill="var(--pine-lit)"/><path d="${halfTier(x, t, 1)}" fill="var(--pine-shade)"/>`)
    .join("");
  return `<g class="pine"><path d="${trunk(x, ground, height, width)}" fill="var(--trunk)"/>${halves}</g>`;
}

/** A cabin with a lit window, for a protected post. */
export function cabin(x: number, ground: number, scale = 1): string {
  const H = ground;
  return (
    `<g class="cabin" transform="translate(${n(x * (1 - scale))} ${n(H * (1 - scale))}) scale(${n(scale * 100) / 100})">` +
    `<path d="M${x - 36} ${H + 4}v-46h72v46z" fill="var(--wall)"/>` +
    `<path d="M${x + 8} ${H + 4}v-46h28v46z" fill="var(--wall-shade)"/>` +
    `<path d="M${x - 48} ${H - 38}L${x} ${H - 82}L${x + 48} ${H - 38}z" fill="var(--roof)"/>` +
    `<path d="M${x + 18} ${H - 66}v-22h11v32z" fill="var(--roof)"/>` +
    `<path d="M${x - 24} ${H + 4}v-32h18v32z" fill="var(--roof)"/>` +
    `<path d="M${x + 6} ${H - 28}h18v16h-18z" fill="var(--window)"/>` +
    `<path d="M${x + 15} ${H - 28}v16M${x + 6} ${H - 20}h18" stroke="var(--wall-shade)" stroke-width="2"/>` +
    `</g>`
  );
}

export const GROVE_WIDTH = 300;
export const GROVE_HEIGHT = 384;
const GROUND = 380;

/** The inside of a grove's <svg>: one tree or cabin per post, evenly spaced. */
export function grove(posts: { words: number | undefined }[]): string {
  const shown = posts.slice(0, GROVE_LIMIT);
  // Up to three posts stand 95 apart; more than that close ranks and shrink to match.
  const spacing = 285 / Math.max(3, shown.length);
  const scale = Math.min(1, spacing / 95);
  return shown
    .map(({ words }, i) => {
      const x = n(GROVE_WIDTH / 2 + (i - (shown.length - 1) / 2) * spacing);
      if (words === undefined) return cabin(x, GROUND, scale);
      const { height, width } = treeSize(words);
      return pine(x, GROUND, height, width * scale);
    })
    .join("");
}

export const BACKGROUND_WIDTH = 1600;

/** The two pale layers behind the groves. A fixed seed keeps every build identical. */
export function backgroundLayers() {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const layer = (count: number, sceneHeight: number, min: number, spread: number, width: number, color: string) => {
    let crowns = "";
    let trunks = "";
    for (let i = 0; i < count; i++) {
      const height = min + random() * spread;
      const x = i * (BACKGROUND_WIDTH / count) + random() * 20;
      const w = width * (0.7 + random() * 0.5);
      crowns += tiers(x, sceneHeight, height, w).map((t) => wholeTier(x, t)).join("");
      trunks += trunk(x, sceneHeight, height, w);
    }
    const band = `M0 ${sceneHeight - 46}H${BACKGROUND_WIDTH}V${sceneHeight}H0z`;
    return {
      height: sceneHeight,
      markup: [trunks, crowns, band].map((d) => `<path d="${d}" fill="var(${color})"/>`).join(""),
    };
  };
  return { far: layer(44, 420, 190, 190, 78, "--trees-far"), near: layer(34, 330, 120, 170, 84, "--trees-near") };
}
