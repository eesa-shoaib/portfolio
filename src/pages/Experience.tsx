import { DataRow } from "../components/ui/DataRow";
import { Disclosure } from "../components/ui/Disclosure";
import { StatusDot } from "../components/ui/StatusDot";
import { education, isPresent, work, type Role } from "../lib/content";
import { formatRange } from "../lib/format";

function RoleMeta({ role }: { role: Role }) {
  return (
    <div className="grid w-full gap-1 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-4">
      <span className="font-mono text-xs text-base-content/80">
        {formatRange(role.start, role.end)}
      </span>
      <span>
        <span className="font-semibold">{role.title}</span>
        <span className="text-base-content/80"> · {role.org}</span>
        <span className="text-base-content/80"> · {role.place}</span>
      </span>
      {isPresent(role) ? <StatusDot label="Present" /> : null}
    </div>
  );
}

function RoleRow({ role }: { role: Role }) {
  if (role.bullets.length === 0) {
    return (
      <DataRow>
        <RoleMeta role={role} />
      </DataRow>
    );
  }

  return (
    <Disclosure summary={<RoleMeta role={role} />}>
      <ul className="space-y-2 text-sm">
        {role.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2">
            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-primary" />
            <span className="max-w-[68ch]">{bullet}</span>
          </li>
        ))}
      </ul>
    </Disclosure>
  );
}

export default function ExperiencePage() {
  return (
    <div className="space-y-6">
      <h1 className="font-mono text-2xl font-bold uppercase">Experience</h1>

      <section aria-labelledby="work-title">
        <h2
          id="work-title"
          className="font-mono text-sm font-bold uppercase tracking-wide text-base-content/80"
        >
          Work
        </h2>
        <div className="mt-3 border border-base-300 bg-base-200">
          {work.map((role) => (
            <RoleRow key={role.id} role={role} />
          ))}
        </div>
      </section>

      <section aria-labelledby="education-title">
        <h2
          id="education-title"
          className="font-mono text-sm font-bold uppercase tracking-wide text-base-content/80"
        >
          Education
        </h2>
        <div className="mt-3 border border-base-300 bg-base-200">
          {education.map((role) => (
            <RoleRow key={role.id} role={role} />
          ))}
        </div>
      </section>
    </div>
  );
}
