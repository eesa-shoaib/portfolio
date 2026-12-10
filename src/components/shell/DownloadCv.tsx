import { profile } from "../../lib/content";

type DownloadCvProps = {
  className?: string;
  label?: string;
};

export function DownloadCv({ className = "", label = "CV (PDF)" }: DownloadCvProps) {
  return (
    <a href={profile.cv} download className={className}>
      {label}
    </a>
  );
}
