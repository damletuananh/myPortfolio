import {
  Cube,
  EnvelopeSimple,
  GithubLogo,
  Globe,
  LinkedinLogo,
  PlayCircle,
  Plus,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";
import type { SocialPlatform } from "@/types";

const SOCIAL_GLYPHS = {
  github: GithubLogo,
  linkedin: LinkedinLogo,
  email: EnvelopeSimple,
} as const;

export function SocialGlyph({ platform }: { platform: SocialPlatform }) {
  const Icon = SOCIAL_GLYPHS[platform] ?? EnvelopeSimple;
  return <Icon size="1em" weight="bold" aria-hidden="true" />;
}

/**
 * Tactile print-inspired barcode SVG (`viewBox="0 0 190 69"`).
 */
const BARCODE_BARS: readonly [number, number][] = [
  [2, 4], [9, 2], [14, 6], [23, 2], [28, 3], [34, 7], [44, 2], [49, 4],
  [56, 2], [61, 6], [70, 3], [76, 2], [81, 5], [89, 2], [94, 4], [101, 2],
  [106, 7], [116, 2], [121, 4], [128, 3], [134, 2], [139, 6], [148, 2], [153, 4],
  [160, 3], [166, 2], [171, 6], [180, 2], [185, 3],
];

export function BarcodeSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 190 69"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {BARCODE_BARS.map(([x, w], i) => (
        <rect key={i} x={x} y={0} width={w} height={69} />
      ))}
    </svg>
  );
}

/**
 * Tall curved laurel / parenthesis frame SVG (`viewBox="0 0 40 159"`).
 * Used around the Clients manifesto quote and Project Awards honors.
 */
export function LaurelIcon({
  side,
  className = "",
}: {
  side: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 159"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={side === "right" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M37.5 1.5C18.2 26.5 8.5 52.8 8.5 79.5C8.5 106.2 18.2 132.5 37.5 157.5L32.8 158.8C10.8 133.2 0.8 106.5 0.8 79.5C0.8 52.5 10.8 25.8 32.8 0.2L37.5 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Geometric credentials & jury emblem (`viewBox="0 0 68 49"`) for the About Credentials/Certifications block.
 */
export function AwwwardsLogoSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 68 49"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Credentials and Honors Emblem"
      role="img"
    >
      <path
        d="M2 5H12.5L20 32.5L28.5 5H37.5L46 32.5L53.5 5H64L51 45H41L33 19.5L25 45H15L2 5Z"
        fill="currentColor"
      />
      <circle cx="62" cy="41" r="4.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Architectural Certification Orbit Seal (`viewBox="0 0 68 49"`) for verified Coursera Specializations.
 */
export function CertificationEmblemSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 68 49"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Verified Specializations Seal"
      role="img"
    >
      <path
        d="M24 7C12.954 7 4 14.835 4 24.5C4 34.165 12.954 42 24 42C30.4 42 36.1 39.4 39.8 35.3L34.3 30.8C31.8 33.4 28.1 35 24 35C17.1 35 11.5 30.3 11.5 24.5C11.5 18.7 17.1 14 24 14C28.1 14 31.8 15.6 34.3 18.2L39.8 13.7C36.1 9.6 30.4 7 24 7Z"
        fill="currentColor"
      />
      <path
        d="M49.5 10L53.2 20.3L63.5 24L53.2 27.7L49.5 38L45.8 27.7L35.5 24L45.8 20.3L49.5 10Z"
        fill="currentColor"
      />
      <circle cx="61" cy="40" r="4" fill="currentColor" />
    </svg>
  );
}

const CLIENT_CATEGORY_ICONS = {
  web: Globe,
  "3d": Cube,
  motion: PlayCircle,
  brand: Sparkle,
} as const;

/**
 * Crisp category glyph for Milestones & Credentials rows:
 * - "web": Frontend, WebGL & UX Craft
 * - "3d": System Architecture, Data & Applied AI
 * - "motion": Interactive Builds & STEM Outreach
 * - "brand": Awards, Academic & Community Leadership
 */
export function ClientCategoryIcon({
  category,
  className = "",
}: {
  category: "web" | "3d" | "motion" | "brand";
  className?: string;
}) {
  const Icon = CLIENT_CATEGORY_ICONS[category] ?? Sparkle;
  return (
    <Icon
      className={className}
      size="100%"
      weight="bold"
      aria-hidden="true"
    />
  );
}

/**
 * Architectural 2px orthogonal plus/cross marker with optional slow rotation.
 */
export function PlusCross({
  className = "",
  rotating = false,
}: {
  className?: string;
  rotating?: boolean;
}) {
  return (
    <span
      className={`plusCross ${rotating ? "rotating" : ""} ${className}`.trim()}
      aria-hidden="true"
    >
      <Plus size="100%" weight="bold" aria-hidden="true" />
    </span>
  );
}
