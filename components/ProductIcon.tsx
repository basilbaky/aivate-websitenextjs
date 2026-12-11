// Line icons for the CURA and RIVA pages. Inline SVG: no requests, no icon font.

const PATHS = {
  chat: "M4 5h16v11H9l-5 4z M8 9.5h8 M8 12.5h5",
  phone: "M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z",
  message: "M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z M9 9c0 3 3 6 6 6",
  team: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M3 20c0-4 2.5-6 6-6s6 2 6 6 M16 5a3 3 0 0 1 0 6 M17 14c2.6.4 4 2.5 4 6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7",
  chart: "M4 20V4 M4 20h16 M8 16v-5 M12 16V8 M16 16v-7",
  doc: "M6 3h8l5 5v13H6z M14 3v5h5 M9 13h7 M9 17h7",
  support: "M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v5H4z M17 14h3v5h-3z M20 19c0 2-3 2.5-6 2.5",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  star: "M12 3l2.6 5.6 6 .7-4.5 4.2 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6z M8.5 12l2.5 2.500 4.5-5",
  check: "M5 12.500l4.5 4.500L19 7",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.500 2",
  cloud: "M7 18a4.500 4.500 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.800 3.800 0 0 1-.5 7.500z",
  bag: "M5 8h14l-1 13H6z M9 8V6a3 3 0 0 1 6 0v2",
  health: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  bed: "M3 19V6 M3 15h18v4 M21 15v-3a3 3 0 0 0-3-3h-7v6 M7 12a2 2 0 1 0 0-.1z",
  building: "M4 21V4h10v17 M14 9h6v12 M3 21h18 M7 8h4 M7 12h4 M7 16h4",
  factory: "M3 21V10l6 4v-4l6 4V5h4l2 16z",
  coin: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15 9c-1-1.500-6-2-6 .8s6 1.600 6 4.400-5 2.600-6.500 .8 M12 6v12",
  school: "M2 9l10-5 10 5-10 5z M6 11v5c3 3 9 3 12 0v-5",
  video: "M3 7h12v10H3z M15 10l6-3v10l-6-3",
};

export type IconName = keyof typeof PATHS;

export default function ProductIcon({ name }: { name: IconName }) {
  return (
    <span className="av-pp-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={PATHS[name]} />
      </svg>
    </span>
  );
}
