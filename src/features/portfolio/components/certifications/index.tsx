import { cn } from "@/lib/utils";
import { CollapsibleList } from "@/components/collapsible-list";
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel";
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy";
import { CERTIFICATIONS } from "@/features/portfolio/data/certifications";

import { CertificationItem } from "./certification-item";

const ID = "certifications";

export function Certifications({
  className,
  ...props
}: React.ComponentProps<typeof Panel>) {
  return (
    <Panel id={ID} className={cn(className)} {...props}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Certifications</a>
          <PanelTitleSup>({CERTIFICATIONS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <CollapsibleList
        items={CERTIFICATIONS}
        max={4}
        keyExtractor={(item) => item.id}
        renderItem={(item) => <CertificationItem certification={item} />}
      />
    </Panel>
  );
}
