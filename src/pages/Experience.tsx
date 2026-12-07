import { Pane } from "../components/ui/Pane";
import { education, work, type Role } from "../lib/content";
import { formatRange } from "../lib/format";

function RoleCard({
  role,
  titleAs,
  index,
}: {
  role: Role;
  titleAs: "h2" | "h3";
  index: number;
}) {
  return (
    <li className="career-item">
      <span className="career-index" aria-hidden="true">
        {String(index).padStart(2, "0")}
      </span>
      <Pane title={role.title} titleAs={titleAs} className="window-wrap">
        <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs uppercase tracking-wide opacity-65">
          <span>
            {role.org} · {role.place}
          </span>
          <span className="shrink-0">{formatRange(role.start, role.end)}</span>
        </p>
        {role.bullets.length > 0 ? (
          <ul className="ascii-list mt-3 space-y-1.5 text-sm">
            {role.bullets.map((bullet) => (
              <li key={bullet} className="max-w-[68ch] leading-relaxed">
                {bullet}
              </li>
            ))}
          </ul>
        ) : null}
      </Pane>
    </li>
  );
}

export default function ExperiencePage() {
  return (
    <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-8">
      <section aria-labelledby="work-heading" className="min-w-0">
        <h1
          id="work-heading"
          className="mb-3 font-[family-name:var(--font-chicago)] text-xl"
        >
          Work
        </h1>
        <ol className="career">
          {work.map((role, index) => (
            <RoleCard key={role.id} role={role} titleAs="h2" index={index + 1} />
          ))}
        </ol>
      </section>

      <section aria-labelledby="education-heading" className="min-w-0">
        <h2
          id="education-heading"
          className="mb-3 font-[family-name:var(--font-chicago)] text-xl"
        >
          Education
        </h2>
        <ol className="career">
          {education.map((role, index) => (
            <RoleCard key={role.id} role={role} titleAs="h3" index={index + 1} />
          ))}
        </ol>
      </section>
    </div>
  );
}
