import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AUTHOR, activeSocialLinks } from "@/content/site";
import { pageHead } from "@/lib/seo";
import { PageIntro, Placeholder } from "@/components/site/Section";
import { SocialIcon } from "@/components/site/SocialIcon";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Contact",
      path: "/contact",
      description: `Get in touch with ${AUTHOR.name}: questions, feedback, corrections and invitations.`,
    }),
  component: ContactPage,
});

const field =
  "mt-2 w-full rounded-sm border border-input bg-card px-4 py-3 text-[0.95rem] focus:border-primary focus:outline-none disabled:opacity-60";

/**
 * The site has no mail server, so the form does not send anything itself: it
 * opens the visitor's own email app with the message filled in, addressed to
 * AUTHOR.email (src/content/site.ts). Until that address is set, the form is
 * disabled and says so.
 */
function ContactPage() {
  const email = AUTHOR.email;
  const social = activeSocialLinks();
  const [opened, setOpened] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `${message}\n\n${name}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <>
      <PageIntro eyebrow="Contact" title="Get in touch">
        Questions about something you read or watched, corrections, or invitations to speak are all
        welcome.
      </PageIntro>

      <div className="container-page grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={onSubmit} className="max-w-xl space-y-5" aria-describedby="contact-note">
          {!email && (
            <Placeholder>
              <span id="contact-note">
                A contact email has not been set yet, so this form is not active. Once it is, the
                form opens your email app with your message ready to send.
              </span>
            </Placeholder>
          )}
          <div>
            <label htmlFor="name" className="text-sm font-medium">
              Your name
            </label>
            <input
              id="name"
              name="name"
              required
              maxLength={120}
              disabled={!email}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="subject" className="text-sm font-medium">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              required
              maxLength={160}
              disabled={!email}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={7}
              maxLength={3000}
              disabled={!email}
              className={field}
            />
          </div>
          <button
            type="submit"
            disabled={!email}
            className="rounded-sm bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Open in my email app
          </button>
          {email && (
            <p id="contact-note" className="text-sm text-muted-foreground" aria-live="polite">
              {opened
                ? "Your email app should now be open with the message filled in. Press send there."
                : "This opens your own email app with the message filled in; nothing is sent from this page."}
            </p>
          )}
        </form>

        <aside className="space-y-8">
          <div>
            <h2 className="eyebrow">Email</h2>
            {email ? (
              <a
                href={`mailto:${email}`}
                className="mt-2 inline-block font-display text-xl text-primary hover:underline"
              >
                {email}
              </a>
            ) : (
              <p className="mt-2 text-muted-foreground">To be added.</p>
            )}
          </div>
          <div>
            <h2 className="eyebrow">Elsewhere</h2>
            {social.length ? (
              <ul className="mt-3 space-y-2">
                {social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-primary"
                    >
                      <SocialIcon label={s.label} /> {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-muted-foreground">YouTube and other links to be added.</p>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
