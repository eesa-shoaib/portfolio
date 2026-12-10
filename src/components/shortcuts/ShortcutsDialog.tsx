import { forwardRef } from "react";
import { useLocation } from "react-router";

import { nativeShortcuts, shortcutsFor } from "../shortcuts/registry";
import { Titlebar } from "../ui/Titlebar";

/** Native dialog: focus trap and Esc come from the platform. Chrome is a window. */
export const ShortcutsDialog = forwardRef<HTMLDialogElement>(function ShortcutsDialog(_, ref) {
  const { pathname } = useLocation();
  const shortcuts = shortcutsFor(pathname);

  return (
    <dialog
      ref={ref}
      aria-labelledby="shortcuts-title"
      className="window w-[min(28rem,92vw)] p-0 backdrop:bg-black/50"
    >
      <form method="dialog">
        <Titlebar
          title="About this site"
          titleId="shortcuts-title"
          titleAs="h2"
          closeSubmit
        />
      </form>

      <div className="window-body p-0">
        <p className="max-w-[68ch] px-3 py-3 leading-relaxed">
          This is a portfolio of projects, internships, and a CV. The menu bar is how you move
          around, and the inverted title is the page you are on. Email, GitHub, and LinkedIn
          are in the footer. The keys below are optional.
        </p>
        <dl>
          {nativeShortcuts.map((shortcut) => (
            <div key={shortcut.keys} className="flex items-baseline gap-4 border-b border-current/20 px-3 py-2">
              <dt className="w-36 shrink-0 text-xs">{shortcut.keys}</dt>
              <dd className="text-sm">{shortcut.label}</dd>
            </div>
          ))}
          {shortcuts.map((shortcut) => (
            <div key={shortcut.id} className="flex items-baseline gap-4 border-b border-current/20 px-3 py-2 last:border-b-0">
              <dt className="w-36 shrink-0 text-xs">
                {shortcut.keys.map((key) => (
                  <kbd key={key} className="keycap mr-1">
                    {key}
                  </kbd>
                ))}
              </dt>
              <dd className="text-sm">{shortcut.label}</dd>
            </div>
          ))}
        </dl>

        <div className="flex justify-end gap-2 border-t border-current px-3 py-3">
          <form method="dialog">
            <button type="submit" className="bevel bevel-default">
              Close
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
});
