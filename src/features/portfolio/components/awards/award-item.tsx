import { format } from "date-fns";
import { CrownIcon, PaperclipIcon } from "lucide-react";

import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { IconTile } from "@/components/ui/icon-tile";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Collapsible,
  CollapsibleChevronsUpDownIcon,
} from "@/components/collapsible-animated";
import { Markdown } from "@/components/markdown";
import type { Award } from "@/features/portfolio/types/awards";

export function AwardItem({
  award,
  className,
}: {
  award: Award;
  className?: string;
}) {
  const canExpand = !!award.description;

  return (
    <Collapsible className={className}>
      {/* Only the title is the trigger (accordion pattern); its overlay keeps
          the whole row clickable, while the paperclip link sits above it. */}
      <div className="relative flex items-center hover:bg-accent-muted">
        <IconTile className="mx-4">{award.icon ?? <CrownIcon />}</IconTile>

        <div className="flex flex-1 items-center gap-2 border-l border-dashed border-line p-4">
          <div className="flex-1">
            <h3 className="mb-1 leading-snug font-medium text-balance">
              {canExpand ? (
                <CollapsibleTrigger className="text-left">
                  <span className="absolute inset-0" aria-hidden />
                  {award.title}
                </CollapsibleTrigger>
              ) : (
                award.title
              )}
            </h3>

            <dl className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
              <div>
                <dt className="sr-only">Prize</dt>
                <dd>{award.prize}</dd>
              </div>

              <Separator
                className="data-vertical:h-4 data-vertical:self-center"
                orientation="vertical"
                aria-hidden
              />

              <div>
                <dt className="sr-only">Awarded in</dt>
                <dd>
                  <time dateTime={award.date}>
                    {format(new Date(award.date), "MM.yyyy")}
                  </time>
                </dd>
              </div>

              <Separator
                className="data-vertical:h-4 data-vertical:self-center"
                orientation="vertical"
                aria-hidden
              />

              <div>
                <dt className="sr-only">Received in Grade</dt>
                <dd>{award.grade}</dd>
              </div>
            </dl>
          </div>

          {award.referenceLink && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    className="relative flex size-6 shrink-0 items-center justify-center text-muted-foreground after:absolute after:-inset-2 hover:text-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
                    href={award.referenceLink}
                    target="_blank"
                    rel="noopener"
                    aria-label="Open reference attachment"
                  >
                    <PaperclipIcon />
                  </a>
                }
              />
              <TooltipContent>
                <p>Open reference attachment</p>
              </TooltipContent>
            </Tooltip>
          )}

          {canExpand && (
            <div className="shrink-0 text-muted-foreground [&_svg]:size-4">
              <CollapsibleChevronsUpDownIcon duration={0.15} />
            </div>
          )}
        </div>
      </div>

      {canExpand && (
        <CollapsibleContent className="overflow-hidden">
          <div className="typeset typeset-description border-t border-line p-4">
            <Markdown>{award.description}</Markdown>
          </div>
        </CollapsibleContent>
      )}
    </Collapsible>
  );
}
