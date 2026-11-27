export type ShortcutId =
  | "help"
  | "filter"
  | "up"
  | "down"
  | "prev"
  | "next"
  | "escape";

export type Shortcut = {
  id: ShortcutId;
  /** Alternate key labels that produce the same action. */
  keys: string[];
  label: string;
  /** 0: universal, 1: list motion, 2: optional. */
  layer: 0 | 1 | 2;
};

const universal: Shortcut[] = [{ id: "help", keys: ["?"], label: "keys", layer: 0 }];

const projects: Shortcut[] = [
  { id: "up", keys: ["↑", "k"], label: "up", layer: 0 },
  { id: "down", keys: ["↓", "j"], label: "down", layer: 0 },
  { id: "filter", keys: ["/"], label: "filter", layer: 1 },
  { id: "prev", keys: ["["], label: "previous project", layer: 2 },
  { id: "next", keys: ["]"], label: "next project", layer: 2 },
];

/**
 * The single registry. The key bar and the shortcuts dialog both read this,
 * so hints can never describe a key that does nothing on the route.
 */
export function shortcutsFor(pathname: string): Shortcut[] {
  if (pathname.startsWith("/projects")) return [...universal, ...projects];
  return universal;
}

export const keyToId: Record<string, ShortcutId> = {
  "?": "help",
  "/": "filter",
  j: "down",
  ArrowDown: "down",
  k: "up",
  ArrowUp: "up",
  "[": "prev",
  "]": "next",
  Escape: "escape",
};

/** Native keys every route supports; shown in the dialog, not the key bar. */
export const nativeShortcuts = [
  { keys: "Tab / Shift+Tab", label: "move focus" },
  { keys: "Enter", label: "open the focused link or button" },
  { keys: "Esc", label: "close the dialog or clear the filter" },
];
