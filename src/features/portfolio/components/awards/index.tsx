import { cn } from "@/lib/utils";
import { CollapsibleList } from "@/components/collapsible-list";
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel";
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy";
import { AWARDS } from "@/features/portfolio/data/awards";

import { AwardItem } from "./award-item";

const ID = "awards";

export function Awards({
  className,
  ...props
}: React.ComponentProps<typeof Panel>) {
  return (
    <Panel id={ID} className={cn(className)} {...props}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Awards</a>
          <PanelTitleSup>({AWARDS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <CollapsibleList
        items={AWARDS}
        max={4}
        keyExtractor={(item) => item.id}
        renderItem={(item) => <AwardItem award={item} />}
      />
    </Panel>
  );
}
