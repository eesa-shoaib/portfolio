import { profile } from "../../lib/content";
import { DownloadCv } from "./DownloadCv";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

/**
 * Light menu bar, black titles, like the classic Mac bar.
 * The name sits in the Apple-menu slot. It is a label, not a control.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-base-100 bg-base-content text-base-100">
      <div className="shell flex items-stretch">
        <span className="menu-title flex min-h-10 items-center px-3">{profile.name}</span>
        <MobileMenu />
        <NavLinks />
        <div className="ml-auto flex items-stretch">
          <DownloadCv className="menu-title flex min-h-10 items-center px-3" />
        </div>
      </div>
    </header>
  );
}
