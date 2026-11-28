import { ContactForm } from "../components/contact/ContactForm";
import { Pane } from "../components/ui/Pane";
import { contactLinks } from "../lib/content";

export default function ContactPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-mono text-2xl font-bold uppercase">Contact</h1>

      <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <Pane title="Links">
          <ul className="divide-y divide-base-300">
            {contactLinks.map((link) => (
              <li key={link.id} className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0">
                <span className="font-mono text-xs uppercase tracking-wide text-base-content/80">
                  {link.label}
                </span>
                {link.href ? (
                  <a
                    href={link.href}
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="truncate text-sm hover:text-accent"
                  >
                    {link.value}
                  </a>
                ) : (
                  <span className="text-sm">{link.value}</span>
                )}
              </li>
            ))}
          </ul>
        </Pane>

        <Pane title="Message">
          <ContactForm />
        </Pane>
      </div>
    </div>
  );
}
