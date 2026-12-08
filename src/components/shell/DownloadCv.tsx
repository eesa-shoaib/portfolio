import { profile } from "../../lib/content";

type DownloadCvProps = {
  className?: string;
};

export function DownloadCv({ className = "" }: DownloadCvProps) {
  return (
    <a href={profile.cv} download aria-label="Download CV" className={className}>
      CV
    </a>
  );
}
