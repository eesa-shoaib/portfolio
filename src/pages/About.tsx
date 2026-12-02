import { Pane } from "../components/ui/Pane";
import { education, profile, techByGroup, techGroups } from "../lib/content";
import { formatRange } from "../lib/format";

export default function AboutPage() {
  const school = education[0];

  return (
    <div className="space-y-6">
      <h1 className="font-mono text-2xl font-bold uppercase">About</h1>

      <p className="max-w-[68ch] leading-relaxed">{profile.summary}</p>

      <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-base-content/80">
        <span aria-hidden="true" className="h-2 w-2 bg-success" />
        {profile.location}
      </p>

      <Pane title="Skills">
        <dl className="space-y-4">
          {techGroups.map((group) => (
            <div key={group.key} className="grid gap-1 md:grid-cols-[10rem_1fr] md:gap-4">
              <dt className="font-mono text-xs uppercase tracking-wide text-base-content/80">
                {group.label}
              </dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1">
                {techByGroup(group.key).map((item) => (
                  <span
                    key={item.name}
                    className={item.primary ? "font-semibold" : "text-base-content/80"}
                  >
                    {item.name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Pane>

      {school ? (
        <Pane title="Education">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-semibold">{school.title}</span>
            <span>{school.org}</span>
            <span className="font-mono text-xs text-base-content/80">
              {formatRange(school.start, school.end)}
            </span>
          </p>
        </Pane>
      ) : null}
    </div>
  );
}
