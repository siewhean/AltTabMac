import { JsonLd } from "@/components/seo/json-ld";
import { LastReviewed } from "@/components/seo/last-reviewed";
import { FooterSection } from "@/components/sections/footer-section";
import { Button } from "@/components/ui/button";
import { SectionShell } from "@/components/ui/section-shell";
import { SiteHeader } from "@/components/ui/site-header";
import { productFacts } from "@/content/product-facts";
import { createPageMetadata } from "@/lib/seo";
import {
  createArticleStructuredData,
  createBreadcrumbStructuredData,
  createWebPageStructuredData,
} from "@/lib/structured-data";

const title = "CmdTab vs BetterCmdTab: two Mac window switchers compared";
const description =
  "BetterCmdTab is a free, open-source Cmd+Tab replacement. CmdTab is a paid window switcher in private beta. Compare windows, previews, search, browser tabs, price and permissions.";
const path = "/compare/cmdtab-vs-bettercmdtab";
const reviewed = "2026-12-15";
const betterCmdTabHome = "https://bettercmdtab.app/";
const breadcrumbs = [
  { name: "Home", path: "/" as const },
  { name: "Mac window switchers compared", path: "/compare/mac-window-switchers" as const },
  { name: "CmdTab vs BetterCmdTab", path: path as "/compare/cmdtab-vs-bettercmdtab" },
];

const comparisonRows = [
  [
    "What appears in the list",
    "Every open window gets its own entry, including minimised windows and windows on other Spaces.",
    "Each eligible window is a separate entry in one exact-window recent-use order, including several windows of the same app.",
  ],
  [
    "Layouts",
    "List, grid and live-preview layouts.",
    "Three modes: Classic Grid, Command Palette and Radial Menu.",
  ],
  [
    "Search",
    "Type a letter to jump to a match, or press / to fuzzy-search windows and launch installed apps.",
    "Command Palette searches app and window titles and remembers repeated selections.",
  ],
  [
    "Browser and app tabs",
    "Press \\ to drill into tabs in supported browsers, Finder and Terminal (needs Automation access).",
    "Switches between windows; tab-level switching is not part of the documented feature set.",
  ],
  [
    "Window actions",
    "Not compared here; check the official site.",
    "Hide the selected app, minimise or close the selected window, or quit the app.",
  ],
  [
    "Price and licence",
    "Free, open source under GPL v3, no Pro tier, account or licence key.",
    `${productFacts.trialLength}, then a one-time ${productFacts.licensePrice} licence.`,
  ],
  [
    "System requirements",
    "macOS 13 or later, Apple Silicon or Intel.",
    productFacts.minimumMacOS,
  ],
  [
    "Permissions",
    "Accessibility required; Screen Recording optional for live previews.",
    "Accessibility required; Screen Recording enables live previews.",
  ],
  [
    "Availability",
    "Public download from GitHub or Homebrew.",
    "Private beta. Join the waitlist to be invited.",
  ],
] as const;

export const metadata = createPageMetadata({
  title,
  description,
  path,
  imageAlt: "Source-dated comparison of CmdTab and BetterCmdTab for macOS",
});

const linkClass = "text-cyan underline underline-offset-4 hover:text-text";

export default function CmdTabVsBetterCmdTabPage() {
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
          about: ["BetterCmdTab", "CmdTab", "Mac window switchers"],
          citation: [betterCmdTabHome],
        })}
      />
      <SiteHeader />
      <SectionShell
        headingAs="h1"
        breadcrumbs={breadcrumbs}
        eyebrow="Focused comparison"
        title="CmdTab vs BetterCmdTab: which Mac window switcher fits you?"
        description="Both replace the app-only Command-Tab with a list of individual windows. BetterCmdTab is free, open source and available today. CmdTab is a paid beta built around exact-window recency, three switching modes and quick actions."
        className="pt-14"
      >
        <div className="mb-8">
          <LastReviewed date={reviewed} />
        </div>
        <p id="comparison-scroll-hint" className="mb-3 text-xs leading-5 text-subdued md:hidden">
          Swipe or use the arrow keys inside the table to compare all three columns.
        </p>
        <div
          role="region"
          aria-label="Comparison of BetterCmdTab and CmdTab"
          aria-describedby="comparison-scroll-hint"
          tabIndex={0}
          className="overflow-x-auto rounded-[24px] border border-white/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan/60"
        >
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-white/[0.05] text-text">
              <tr>
                <th className="px-5 py-4 font-medium">Point</th>
                <th className="px-5 py-4 font-medium">BetterCmdTab</th>
                <th className="px-5 py-4 font-medium">CmdTab</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8 bg-white/[0.02]">
              {comparisonRows.map(([point, betterValue, cmdTabValue]) => (
                <tr key={point}>
                  <th scope="row" className="px-5 py-4 font-medium text-text">
                    {point}
                  </th>
                  <td className="px-5 py-4 leading-7 text-muted">{betterValue}</td>
                  <td className="px-5 py-4 leading-7 text-muted">{cmdTabValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionShell>

      <SectionShell eyebrow="Which should you use?" title="Pick by what matters to you" className="pt-0">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="surface-panel p-7">
            <h2 className="text-2xl font-medium tracking-[-0.04em] text-text">
              Choose BetterCmdTab if free and open source come first
            </h2>
            <p className="mt-4 text-base leading-8 text-muted">
              BetterCmdTab costs nothing, publishes its source, says it sends no telemetry, runs on
              macOS 13 and can drill into browser tabs. If you want a capable window switcher today
              without paying, it is a strong choice.
            </p>
          </article>
          <article className="surface-panel p-7">
            <h2 className="text-2xl font-medium tracking-[-0.04em] text-text">
              Choose CmdTab if you want its modes and actions
            </h2>
            <p className="mt-4 text-base leading-8 text-muted">
              CmdTab suits people who want one exact-window recent-use order, a choice of Classic
              Grid, Command Palette or Radial Menu, and quick actions on the selected window. It is
              still in private beta and needs macOS 14 or later.
            </p>
          </article>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Sources"
        title="How this comparison was made"
        description="BetterCmdTab facts come from its official site, reviewed on the date above. Features and prices can change, so check the official site before installing. Anything not stated there is treated as unknown."
        className="pt-0"
      >
        <ul className="space-y-3 text-base leading-8 text-muted">
          <li>
            <a className={linkClass} href={betterCmdTabHome} target="_blank" rel="noreferrer">
              BetterCmdTab official site
            </a>
          </li>
          <li>
            <a className={linkClass} href="/features/window-switcher">
              CmdTab window switcher behaviour
            </a>
          </li>
          <li>
            <a className={linkClass} href="/compare/mac-window-switchers">
              All Mac window switchers compared
            </a>
          </li>
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/waitlist?utm_source=organic_search&utm_medium=comparison&utm_campaign=beta_dec26&utm_content=bettercmdtab_compare_cta">
            Join the waitlist
          </Button>
          <Button href="/guides/command-tab-mac" variant="secondary">
            Read the Command Tab guide
          </Button>
        </div>
      </SectionShell>
      <FooterSection />
    </main>
  );
}
