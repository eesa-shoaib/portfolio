import { Pane } from "../components/ui/Pane";
import { education, profile, techByGroup, techGroups } from "../lib/content";
import { formatTenure } from "../lib/format";

export default function AboutPage() {
  const school = education[0];

  return (
    <div className="w-full space-y-4 md:space-y-6">
      <Pane title="About" titleAs="h1">
        <p className="max-w-[68ch] leading-relaxed">
          {profile.lookingFor} Home has the short version. This page is the skills and the degree
          behind that work.
        </p>
      </Pane>

      <Pane title="Skills" titleAs="h2">
        <dl>
          {techGroups.map((group) => {
            const items = techByGroup(group.key);
            return (
              <div
                key={group.key}
                className="border-b border-base-100 py-3 first:pt-0 last:border-b-0 last:pb-0"
              >
                <dt className="font-[family-name:var(--font-chicago)] text-[1.7rem] leading-tight">
                  {group.label}
                </dt>
                <dd className="mt-2 max-w-[68ch] text-[1.3rem] leading-relaxed">
                  {items.map((item) => item.name).join(" · ")}
                </dd>
              </div>
            );
          })}
        </dl>
      </Pane>

      {school ? (
        <Pane title="Education" titleAs="h2">
          <p>
            {school.title}, {school.org}, {school.place},{" "}
            {formatTenure(school.start, school.end)}
          </p>
        </Pane>
      ) : null}
    </div>
  );
}
