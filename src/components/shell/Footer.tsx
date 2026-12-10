import { Fragment } from "react";
import { useLocation } from "react-router";

import { contactLinks } from "../../lib/content";
import { shortcutsFor } from "../shortcuts/registry";
import { SocialIcon } from "../ui/SocialIcon";

type FooterProps = {
  onShowHelp: () => void;
};

const socialLinks = contactLinks.filter((link) => link.href);

/** Site footer: contact links and desktop shortcut hints. */
export function Footer({ onShowHelp }: FooterProps) {
  const { pathname } = useLocation();
  const hints = shortcutsFor(pathname).filter(
    (shortcut) => shortcut.layer <= 1 && shortcut.id !== "help",
  );

  return (
    <footer className="sticky bottom-0 z-30 border-t border-base-100 text-base-100">
      <div className="shell flex flex-wrap items-center gap-x-1 gap-y-1 py-1">
        <nav aria-label="Links" className="flex flex-wrap items-stretch">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              {...(link.href?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="menu-title flex min-h-12 items-center gap-1.5 px-2 md:min-h-8 md:px-3"
            >
              <SocialIcon name={link.id as "email" | "github" | "linkedin"} />
              {link.label}
            </a>
          ))}
        </nav>

        <div className="shortcut-hints ml-auto items-center gap-x-3 font-[family-name:var(--font-chicago)]">
          {hints.map((hint, index) => (
            <Fragment key={hint.id}>
              {index > 0 ? (
                <span aria-hidden="true" className="opacity-50">
                  |
                </span>
              ) : null}
              <span className="flex items-center gap-1">
                <kbd className="keycap">{hint.keys.join("/")}</kbd>
                {hint.label}
              </span>
            </Fragment>
          ))}

          {hints.length > 0 ? (
            <span aria-hidden="true" className="opacity-50">
              |
            </span>
          ) : null}

          <button type="button" onClick={onShowHelp} className="flex items-center gap-1 hover:underline">
            <kbd className="keycap">?</kbd> keys
          </button>
        </div>
      </div>
    </footer>
  );
}
