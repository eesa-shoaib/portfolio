import { forwardRef } from "react";
import { useLocation } from "react-router";

import { nativeShortcuts, shortcutsFor } from "../shortcuts/registry";

/** Native dialog element: focus trapping and Esc come from the platform. */
export const ShortcutsDialog = forwardRef<HTMLDialogElement>(function ShortcutsDialog(_, ref) {
  const { pathname } = useLocation();
  const shortcuts = shortcutsFor(pathname);

  return (
    <dialog
      ref={ref}
      aria-labelledby="shortcuts-title"
      className="w-[min(28rem,92vw)] border border-base-300 bg-base-200 p-0 text-base-content backdrop:bg-black/60"
    >
      <div className="flex items-center justify-between border-b border-base-300 px-4 py-2">
        <h2
          id="shortcuts-title"
          className="font-mono text-sm font-bold uppercase tracking-wide"
        >
          Keyboard shortcuts
        </h2>
        <form method="dialog">
          <button
            type="submit"
            className="font-mono text-xs uppercase tracking-wide hover:text-accent"
          >
            Close
          </button>
        </form>
      </div>

      <dl className="divide-y divide-base-300">
        {nativeShortcuts.map((shortcut) => (
          <div key={shortcut.keys} className="flex items-baseline gap-4 px-4 py-2">
            <dt className="w-36 shrink-0 font-mono text-xs">{shortcut.keys}</dt>
            <dd className="text-sm text-base-content/80">{shortcut.label}</dd>
          </div>
        ))}
        {shortcuts.map((shortcut) => (
          <div key={shortcut.id} className="flex items-baseline gap-4 px-4 py-2">
            <dt className="w-36 shrink-0 font-mono text-xs">
              {shortcut.keys.map((key) => (
                <kbd key={key} className="kbd mr-1">
                  {key}
                </kbd>
              ))}
            </dt>
            <dd className="text-sm text-base-content/80">{shortcut.label}</dd>
          </div>
        ))}
      </dl>
    </dialog>
  );
});
