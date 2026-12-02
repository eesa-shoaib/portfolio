import { useLocation } from "react-router";

import { profile } from "../../lib/content";
import { shortcutsFor } from "../shortcuts/registry";
import { StatusDot } from "../ui/StatusDot";

type KeyBarProps = {
  onShowHelp: () => void;
};

export function KeyBar({ onShowHelp }: KeyBarProps) {
  const { pathname } = useLocation();
  const hints = shortcutsFor(pathname).filter(
    (shortcut) => shortcut.layer <= 1 && shortcut.id !== "help",
  );

  return (
    <div className="sticky bottom-0 z-30 hidden border-t border-base-300 bg-base-200 md:block">
      <div className="mx-auto flex min-h-9 max-w-[80rem] flex-wrap items-center gap-x-4 gap-y-1 px-4 py-1.5 font-mono text-xs uppercase tracking-wide text-base-content/80">
        <div className="shortcut-hints items-center gap-4">
          {hints.map((hint) => (
            <span key={hint.id} className="flex items-center gap-1.5">
              <kbd className="kbd">{hint.keys.join("/")}</kbd>
              {hint.label}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onShowHelp}
          className="shortcut-hints items-center gap-1.5 hover:text-accent"
        >
          <kbd className="kbd">?</kbd> keys
        </button>

        <span className="ml-auto flex items-center gap-4">
          {profile.availability ? <StatusDot label={profile.availability} pulse /> : null}
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 bg-success" />
            {profile.location}
          </span>
        </span>
      </div>
    </div>
  );
}
