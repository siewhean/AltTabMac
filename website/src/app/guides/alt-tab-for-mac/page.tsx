import { JsonLd } from "@/components/seo/json-ld";
import { LastReviewed } from "@/components/seo/last-reviewed";
import { FooterSection } from "@/components/sections/footer-section";
import { Button } from "@/components/ui/button";
import { SectionShell } from "@/components/ui/section-shell";
import { SiteHeader } from "@/components/ui/site-header";
import { createPageMetadata } from "@/lib/seo";
import {
  createArticleStructuredData,
  createBreadcrumbStructuredData,
  createWebPageStructuredData,
} from "@/lib/structured-data";

const title = "Alt+Tab for Mac: switch windows, not just apps";
const description =
  "Coming from Windows? On a Mac, Command-Tab switches apps, not windows. Here is what to use instead of Alt+Tab: Command-grave accent, Mission Control, and window switcher apps.";
const path = "/guides/alt-tab-for-mac";
const reviewed = "2026-12-14";
const appleKeyboardShortcuts = "https://support.apple.com/en-sg/102650";
const appleMissionControl = "https://support.apple.com/en-ae/guide/mac-help/mchlb7beb9af/mac";
const altTabHome = "https://alt-tab.app/";
const breadcrumbs = [
  { name: "Home", path: "/" as const },
  { name: "Window switching guide", path: "/guides/switch-between-windows-on-mac" as const },
  { name: "Alt+Tab for Mac", path: path as "/guides/alt-tab-for-mac" },
];

const options = [
  {
    title: "Command-Tab: switch between apps",
    body: "This is the closest built-in shortcut to Alt+Tab, but it lists applications, not windows. If an app has three windows open, it appears once.",
  },
  {
    title: "Command-` (grave accent): cycle windows in the current app",
    body: "Once the right app is in front, hold Command and press the key that types a grave accent to step through that app’s windows. It does not reach windows of other apps.",
  },
  {
    title: "Mission Control: see every window at once",
    body: "Mission Control shows open windows and Spaces so you can pick one visually. It is good for orientation, but it takes over the screen rather than working like a quick keyboard switcher.",
  },
  {
    title: "A window switcher app: Alt+Tab behaviour for individual windows",
    body: "Third-party apps list individual windows, often with previews, in one switcher. AltTab is a long-standing free, open-source option. CmdTab, which is in private beta, adds a Command Palette to search open windows and quick actions such as hide, minimise, close and quit.",
  },
];

export const metadata = createPageMetadata({
  title,
  description,
  path,
  imageAlt: "Guide to Alt+Tab-style window switching on a Mac",
});

export default function AltTabForMacPage() {
  return (
    <main>
      <JsonLd data={createBreadcrumbStructuredData(breadcrumbs)} />
      <JsonLd
        data={createWebPageStructuredData({
          name: title,
          description,
          path,
          dateModified: reviewed,
        })}
      />
      <JsonLd
        data={createArticleStructuredData({
          headline: title,
          description,
          path,
          datePublished: reviewed,
          dateModified: reviewed,
          about: ["Alt+Tab on Mac", "Mac keyboard shortcuts", "Mac window switchers"],
          citation: [appleKeyboardShortcuts, appleMissionControl, altTabHome],
        })}
      />
      <SiteHeader />
      <SectionShell
        headingAs="h1"
        breadcrumbs={breadcrumbs}
        eyebrow="Switching from Windows"
        title="Alt+Tab for Mac: what to use instead"
        description="On Windows, Alt+Tab moves between open windows. On a Mac, the same-looking Command-Tab moves between apps. These are the ways to get window-level switching."
        className="pt-14"
      >
        <div className="mb-8">
          <LastReviewed date={reviewed} />
        </div>
        <section aria-labelledby="answer" className="surface-panel p-7">
          <h2 id="answer" className="text-2xl font-medium tracking-[-0.04em] text-text">
            The short answer
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
            There is no single built-in Mac shortcut that lists every window the way Alt+Tab does.
            Use Command-Tab to reach the app, then Command-` to move between that app’s windows.
            If you want one list of individual windows across all apps, you need a window switcher
            app.
          </p>
        </section>
      </SectionShell>

      <SectionShell eyebrow="Your options" title="Four ways to switch windows on a Mac" className="pt-0">
        <ol className="max-w-3xl space-y-6 text-base leading-8 text-muted">
          {options.map((option, index) => (
            <li key={option.title}>
              <strong className="text-text">
                {index + 1}. {option.title}
              </strong>{" "}
              {option.body}
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted">
          Apple documents the built-in shortcuts in{" "}
          <a
            className="text-cyan underline underline-offset-4 hover:text-text"
            href={appleKeyboardShortcuts}
            target="_blank"
            rel="noreferrer"
          >
            Mac keyboard shortcuts
          </a>{" "}
          and Mission Control in{" "}
          <a
            className="text-cyan underline underline-offset-4 hover:text-text"
            href={appleMissionControl}
            target="_blank"
            rel="noreferrer"
          >
            See all your open windows
          </a>
          .
        </p>
      </SectionShell>

      <SectionShell eyebrow="Choosing" title="Which one fits you?" className="pt-0">
        <p className="max-w-3xl text-base leading-8 text-muted">
          If you keep one or two windows per app, Command-Tab and Command-` may be all you need,
          and they work without installing anything or granting extra permissions. If you often
          have many windows of the same app open and want to jump straight to one, a switcher app is
          worth trying. Compare the options in our{" "}
          <a
            className="text-cyan underline underline-offset-4 hover:text-text"
            href="/compare/mac-window-switchers"
          >
            Mac window switchers comparison
          </a>
          , or read the{" "}
          <a
            className="text-cyan underline underline-offset-4 hover:text-text"
            href="/guides/switch-between-windows-on-mac"
          >
            full guide to switching windows on a Mac
          </a>
          .
        </p>
      </SectionShell>

      <SectionShell
        eyebrow="Private beta"
        title="Want Alt+Tab-style window switching with search?"
        description="CmdTab is a native macOS window switcher for macOS 14 or later, currently in private beta. Join the waitlist to be invited."
        className="pt-0"
      >
        <Button href="/waitlist?utm_source=organic_search&utm_medium=guide&utm_campaign=beta_dec26&utm_content=alt_tab_guide_cta">
          Join the waitlist
        </Button>
      </SectionShell>
      <FooterSection />
    </main>
  );
}
