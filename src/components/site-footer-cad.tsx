import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site";
import { getBuildInfo } from "@/lib/build-info";
import { cn } from "@/lib/utils";
import { SOCIAL, SOCIAL_LINKS } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";

// Imported here rather than through `@/config/site`, which client components
// pull in, to keep the manifest out of client bundles.
import packageJson from "../../package.json";
import { Signature } from "./signature";

const BUILT_WITH = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Base UI",
  "Lucide",
  "MDX",
];

const INSPIRED_BY = [
  "Awwwards",
  "One Page Love",
  "Minimal Gallery",
  "Killer Portfolio",
  "Cofolios",
  "Pafolios",
  "Foleo",
  "DevShowcase",
  "DEV/STATION",
  "GitHub Portfolios",
];

const UMAMI_URL = "https://cloud.umami.is/analytics/eu/share/F4Wi0q99ygVH8Ctq";

const SITE_TITLE = USER.displayName;

const SITE_SUBTITLE = packageJson.description;

export function SiteFooterCad() {
  const craftedByLink = SOCIAL.x;

  const build = getBuildInfo();

  return (
    <footer className="max-w-screen overflow-x-clip px-2 pb-24 lg:pb-2">
      <div className="mx-auto border-x border-x-line group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider" />
        </div>

        <div className="relative">
          <div className="screen-line-bottom flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 px-4 py-3">
            <span className="text-3xl/none font-medium text-background [-webkit-text-stroke:1px_var(--foreground)] [paint-order:stroke_fill]">
              {SITE_TITLE}
            </span>
            <span className="text-sm text-muted-foreground">
              {SITE_SUBTITLE}
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-4">
            <Field label="Crafted by">
              <a
                className="link-underline"
                href={craftedByLink.href}
                target="_blank"
                rel="noopener"
              >
                {craftedByLink.handle}
              </a>
            </Field>

            <Field label="Build">
              {build.commitShortSha ? (
                <>
                  {build.commitUrl ? (
                    <a
                      className="link-underline"
                      href={build.commitUrl}
                      target="_blank"
                      rel="noopener"
                    >
                      {build.commitShortSha}
                    </a>
                  ) : (
                    build.commitShortSha
                  )}

                  {build.environment !== "production" && (
                    <span className="text-muted-foreground">
                      {" "}
                      (
                      {build.environment === "development"
                        ? "local"
                        : build.environment}
                      )
                    </span>
                  )}
                </>
              ) : (
                <span className="text-muted-foreground">unavailable</span>
              )}
            </Field>

            <Field label="Date">
              <time dateTime={build.date}>{build.date}</time>
            </Field>

            <Field label="Deployed on">
              <span className="font-sans" aria-hidden>
                ▲
              </span>
              <span className="sr-only">Vercel</span>
            </Field>

            <Field label="Source code">
              <a
                className="link-underline"
                href={SOURCE_CODE_GITHUB_URL}
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
            </Field>

            <Field label="License">
              <a
                className="link-underline"
                href={LICENSE.url}
                target="_blank"
                rel="noopener"
              >
                {LICENSE.name}
              </a>
            </Field>

            <Field label="Typeface Sans">
              <a
                className="link-underline"
                href="https://fonts.google.com/specimen/Google+Sans+Flex"
                target="_blank"
                rel="noopener"
              >
                Google Sans Flex
              </a>
            </Field>

            <Field label="Typeface Mono">
              <a
                className="link-underline"
                href="https://fonts.google.com/specimen/JetBrains+Mono"
                target="_blank"
                rel="noopener"
              >
                JetBrains Mono
              </a>
            </Field>

            <Field className="col-span-2" label="Built with">
              <ol className="-mx-4 grid grid-cols-2 gap-x-px gap-y-1">
                {BUILT_WITH.map((name) => (
                  <li className="px-4" key={name}>
                    {name}
                  </li>
                ))}
              </ol>
            </Field>

            <Field label="Analytics">
              <a
                className="link-underline"
                href={UMAMI_URL}
                target="_blank"
                rel="noopener"
              >
                Umami
              </a>
            </Field>

            <Field className="col-span-2" label="Inspired by">
              <ol className="-mx-4 grid grid-cols-2 gap-x-px gap-y-1">
                {INSPIRED_BY.map((name) => (
                  <li className="px-4" key={name}>
                    {name}
                  </li>
                ))}
              </ol>
            </Field>

            <Field label="Links">
              <ul className="flex flex-col gap-1">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      className="link-underline"
                      href={link.href}
                      target="_blank"
                      rel="noopener"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </Field>

            <Field label="Approved by">
              <div className="flex h-full flex-col justify-end gap-2">
                <Signature className="w-36 max-w-full self-start" />
                <span className="border-t border-line pt-2 font-sans text-sm/none font-medium tracking-wide uppercase">
                  {USER.displayName}
                </span>
              </div>
            </Field>
          </dl>
        </div>

        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider" />
        </div>

        <div className="screen-line-bottom after:z-1 px-4 py-3 text-center text-xs text-muted-foreground">
          © 2026 Sayed Anowar. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function Field({
  className,
  label,
  children,
}: {
  className?: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 bg-background px-4 py-3",
        className,
      )}
    >
      <dt className="text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="flex-1 text-sm">{children}</dd>
    </div>
  );
}
