import { format } from "date-fns";
import { ArrowUpRightIcon, CircleCheckBigIcon } from "lucide-react";

import { IconTile } from "@/components/ui/icon-tile";
import { Separator } from "@/components/ui/separator";
import type { Certification } from "@/features/portfolio/types/certifications";

export function CertificationItem({
  certification,
}: {
  certification: Certification;
}) {
  return (
    <div className="relative flex items-center pr-4 hover:bg-accent-muted">
      <IconTile className="mx-4">
        {certification.icon ?? <CircleCheckBigIcon />}
      </IconTile>

      <div className="flex-1 space-y-1 border-l border-dashed border-line p-4">
        <h3 className="leading-snug font-medium text-balance">
          <a href={certification.credentialURL} target="_blank" rel="noopener">
            <span className="absolute inset-0" aria-hidden />
            {certification.title}
          </a>
        </h3>

        <dl className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <div>
            <dt className="sr-only">Issued by</dt>
            <dd>
              <span aria-hidden>@</span>
              <span className="ml-0.5">{certification.issuer}</span>
            </dd>
          </div>

          <Separator
            className="data-vertical:h-4 data-vertical:self-center"
            orientation="vertical"
            aria-hidden
          />

          <div>
            <dt className="sr-only">Issued on</dt>
            <dd>
              <time dateTime={certification.issueDate}>
                {format(new Date(certification.issueDate), "MM.yyyy")}
              </time>
            </dd>
          </div>
        </dl>
      </div>

      <ArrowUpRightIcon className="size-4 text-muted-foreground" />
    </div>
  );
}
