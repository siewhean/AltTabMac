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

const title = "Command Tab on Mac: every shortcut, and how to switch windows";
const description =
  "How Command-Tab works on a Mac, the hidden keys inside the app switcher, how to see all of an app's windows, and how to switch individual windows instead of apps.";
const path = "/guides/command-tab-mac";
const reviewed = "2026-12-15";
const appleKeyboardShortcuts = "https://support.apple.com/en-sg/102650";
const appleOpenWindows = "https://support.apple.com/guide/mac-help/mchlb7beb9af/mac";
const macRumorsTips = "https://www.macrumors.com/how-to/macos-app-switcher-tips-hidden-tricks/";
const breadcrumbs = [
  { name: "Home", path: "/" as const },
  { name: "Window switching guide", path: "/guides/switch-between-windows-on-mac" as const },
  { name: "Command Tab on Mac", path: path as "/guides/command-tab-mac" },
];

const switcherKeys = [
  ["Command-Tab", "Open the app switcher and move to the next most recently used app. Let go of Command to switch."],
  ["Tab (keep holding Command)", "Move one app to the right in the switcher."],
  ["Shift-Tab or the left and right arrows", "Move back and forth through the apps."],
  ["Up or down arrow", "Show all open windows of the highlighted app, then pick one with the arrow keys and Return."],
  ["H", "Hide the highlighted app. Press H again to show it."],
  ["Q", "Quit the highlighted app."],
  ["Option, then release Command", "Restore the highlighted app if all of its windows are minimised."],
] as const;

const windowShortcuts = [
  ["Command-` (grave accent)", "Switch between the windows of the app you are using."],
  ["Shift-Command-`", "Go back to the previous window of the app you are using."],
  ["Control-Down Arrow", "Show all windows of the front app at once."],
  ["Control-Up Arrow", "Open Mission Control to see every open window and Space."],
  ["Command-H and Command-M", "Hide the front app, or minimise the front window to the Dock."],
] as const;

export const metadata = createPageMetadata({
  title,
  description,
  path,
  imageAlt: "Guide to the Command-Tab app switcher and window shortcuts on a Mac",
});

function ShortcutTable({
  label,
  rows,
}: {
  label: string;
  rows: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto rounded-[24px] border border-white/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan/60"
    >
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead className="bg-white/[0.05] text-text">
          <tr>
            <th className="px-5 py-4 font-medium">Keys</th>
            <th className="px-5 py-4 font-medium">What it does</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/8 bg-white/[0.02]">
          {rows.map(([keys, effect]) => (
            <tr key={keys}>
              <th scope="row" className="px-5 py-4 font-medium text-text">
                {keys}
              </th>
              <td className="px-5 py-4 leading-7 text-muted">{effect}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const linkClass = "text-cyan underline underline-offset-4 hover:text-text";

export default function CommandTabMacPage() {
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
          about: ["Command-Tab on Mac", "Mac keyboard shortcuts", "Mac window switching"],
          citation: [appleKeyboardShortcuts, appleOpenWindows, macRumorsTips],
        })}
      />
      <SiteHeader />
      <SectionShell
        headingAs="h1"
        breadcrumbs={breadcrumbs}
        eyebrow="Mac guide"
        title="Command Tab on Mac: how it works and every shortcut"
        description="Command-Tab is the fastest way to move between apps on a Mac. It also has hidden keys most people never use, and one gap: it switches apps, not windows."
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
            Hold Command and press Tab to open the app switcher, keep tapping Tab to move along,
            and let go of Command to switch. Each app appears once, however many windows it has
            open. To reach a specific window, highlight the app and press the up or down arrow, or
            switch to the app and press Command-` to cycle its windows.
          </p>
        </section>
      </SectionShell>

      <SectionShell
        eyebrow="Inside the switcher"
        title="Keys you can press while holding Command"
        description="These work while the Command-Tab switcher is on screen, with Command still held down."
        className="pt-0"
      >
        <ShortcutTable label="Keys inside the Command-Tab switcher" rows={switcherKeys} />
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted">
          Showing an app&rsquo;s windows with the arrow keys may not work for full-screen apps on a
          single display. You can also click an app in the switcher, or drag a file onto an app&rsquo;s
          icon there to open it in that app.
        </p>
      </SectionShell>

      <SectionShell
        eyebrow="Windows, not apps"
        title="Shortcuts for switching windows"
        description="Command-Tab moves between apps. These built-in shortcuts work with the windows of one app, or show everything at once."
        className="pt-0"
      >
        <ShortcutTable label="Built-in Mac window shortcuts" rows={windowShortcuts} />
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted">
          The grave accent key is usually just above Tab. If Command-` does nothing on your Mac,
          read{" "}
          <a className={linkClass} href="/guides/cmd-backtick-not-working-mac">
            Command-` not working on Mac
          </a>
          .
        </p>
      </SectionShell>

      <SectionShell eyebrow="The gap" title="Why Command Tab can feel slow with many windows" className="pt-0">
        <p className="max-w-3xl text-base leading-8 text-muted">
          If you keep three browser windows, two Finder windows and a terminal open, Command-Tab
          still shows three app icons. Getting to one exact window takes two steps: pick the app,
          then cycle or arrow through its windows. That is fine with one or two windows per app,
          and it needs no extra software or permissions. With many windows of the same app, it
          becomes the slow part of your day. Coming from Windows, this is the main difference from
          Alt+Tab, explained in{" "}
          <a className={linkClass} href="/guides/alt-tab-for-mac">
            Alt+Tab for Mac
          </a>
          .
        </p>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted">
          A window switcher app fixes this by giving every window its own entry in one list. Free
          options such as AltTab and BetterCmdTab exist, and CmdTab, which is in private beta, adds
          a searchable Command Palette and quick actions. See how they differ in the{" "}
          <a className={linkClass} href="/compare/mac-window-switchers">
            Mac window switchers comparison
          </a>{" "}
          or the{" "}
          <a className={linkClass} href="/compare/cmdtab-vs-macos-command-tab">
            CmdTab versus macOS Cmd+Tab comparison
          </a>
          .
        </p>
      </SectionShell>

      <SectionShell eyebrow="Sources" title="Where these shortcuts come from" className="pt-0">
        <ul className="space-y-3 text-base leading-8 text-muted">
          <li>
            <a className={linkClass} href={appleKeyboardShortcuts} target="_blank" rel="noreferrer">
              Apple Support: Mac keyboard shortcuts
            </a>
          </li>
          <li>
            <a className={linkClass} href={appleOpenWindows} target="_blank" rel="noreferrer">
              Apple Support: See all your open windows on Mac
            </a>
          </li>
          <li>
            <a className={linkClass} href={macRumorsTips} target="_blank" rel="noreferrer">
              MacRumors: macOS app switcher tips and hidden tricks
            </a>
          </li>
        </ul>
      </SectionShell>

      <SectionShell
        eyebrow="Private beta"
        title="Want Command Tab for individual windows?"
        description="CmdTab is a native macOS window switcher for macOS 14 or later, currently in private beta. Join the waitlist to be invited."
        className="pt-0"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/waitlist?utm_source=organic_search&utm_medium=guide&utm_campaign=beta_dec26&utm_content=command_tab_guide_cta">
            Join the waitlist
          </Button>
          <Button href="/features/window-switcher" variant="secondary">
            See how CmdTab switches windows
          </Button>
        </div>
      </SectionShell>
      <FooterSection />
    </main>
  );
}
