import { DownloadCv } from "./DownloadCv";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

/**
 * Menu bar: paper strip, Chicago titles, ink. The current page inverts.
 * CV is labelled so the download is obvious. Help lives in the footer.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-base-100 bg-base-content">
      <div className="shell flex items-stretch">
        <MobileMenu />
        <NavLinks />
        <div className="ml-auto flex items-stretch">
          <DownloadCv className="menu-title flex items-center px-3" />
        </div>
      </div>
    </header>
  );
}
