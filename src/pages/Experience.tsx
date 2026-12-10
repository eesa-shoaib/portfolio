import { Pane } from "../components/ui/Pane";
import { work, type Role } from "../lib/content";
import { formatTenure } from "../lib/format";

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
      <Pane
        title={`${role.title} · ${role.org} · ${formatTenure(role.start, role.end)}`}
        titleAs={titleAs}
        className="window-wrap"
      >
        {role.bullets.length > 0 ? (
          <ul className="bullet-list space-y-1.5">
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
    <div className="experience w-full space-y-8">
      <section aria-labelledby="work-heading">
        <h1 id="work-heading" className="mb-3 font-[family-name:var(--font-chicago)] text-xl">
          Work
        </h1>
        <ol className="career">
          {work.map((role, index) => (
            <RoleCard key={role.id} role={role} titleAs="h2" index={index + 1} />
          ))}
        </ol>
      </section>
    </div>
  );
}
