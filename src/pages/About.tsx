import { Pane } from "../components/ui/Pane";
import { ascii } from "../lib/ascii";
import { education, profile, techByGroup, techGroups } from "../lib/content";
import { formatRange } from "../lib/format";

export default function AboutPage() {
  const school = education[0];

  return (
    <div className="space-y-4 md:space-y-6">
      <Pane title="About" titleAs="h1">
        <p className="max-w-[68ch] leading-relaxed">{profile.summary}</p>
        <p className="mt-3 flex items-center gap-2 text-xs uppercase tracking-wide opacity-65">
          <span aria-hidden="true" className="ascii opacity-55">
            {ascii.here}
          </span>
          {profile.location}
        </p>
      </Pane>

      <Pane title="Skills" titleAs="h2">
        <dl className="space-y-4">
          {techGroups.map((group) => (
            <div key={group.key} className="grid gap-1 md:grid-cols-[10rem_1fr] md:gap-4">
              <dt className="text-xs uppercase tracking-wide opacity-65">{group.label}</dt>
              <dd className="flex flex-wrap gap-x-2 gap-y-1">
                {techByGroup(group.key).map((item) => (
                  <span key={item.name} className={item.primary ? "" : "opacity-65"}>
                    {item.name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Pane>

      {school ? (
        <Pane title="Education" titleAs="h2">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span>{school.title}</span>
            <span>{school.org}</span>
            <span className="text-xs opacity-65">{formatRange(school.start, school.end)}</span>
          </p>
        </Pane>
      ) : null}
    </div>
  );
}
