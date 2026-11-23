import { Link } from "react-router";

type BracketChipProps = {
  children: string;
  href?: string;
  className?: string;
};

export function BracketChip({ children, href, className = "" }: BracketChipProps) {
  const content = `[ ${children} ]`;
  const classes = `bracket-chip ${className}`;

  if (href) {
    if (/^https?:\/\//.test(href)) {
      return (
        <a href={href} className={classes} target="_blank" rel="noreferrer">
          {content}
        </a>
      );
    }

    return (
      <Link to={href} className={classes}>
        {content}
      </Link>
    );
  }

  return <span className={classes}>{content}</span>;
}
