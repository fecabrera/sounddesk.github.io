import { Dialog } from "@base-ui/react/dialog";
import { ChevronRight, ExternalLink, X } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { CatalogGroup } from "@/lib/catalog";
import { base } from "@/lib/site";
import { cn } from "@/lib/utils";

type CatalogEntry = CatalogGroup["entries"][number];
type CatalogSelection = { entry: CatalogEntry; category: string };

type CatalogSectionProps = {
  kind: "effects" | "components";
  title: string;
  groups: readonly CatalogGroup[];
};

function CatalogDetails({ kind, entry, category }: CatalogSelection & { kind: CatalogSectionProps["kind"] }) {
  const screenshot = `${base}images/catalog/${kind}/${entry.id}.webp`;

  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/75" />
      <Dialog.Viewport className="fixed inset-0 z-50 grid grid-rows-[minmax(0,1fr)] place-items-center p-3 sm:p-6">
        <Dialog.Popup
          render={<Card.Root variant="flush" />}
          className="max-h-full min-h-0 w-full max-w-4xl overflow-y-auto overscroll-contain p-5 shadow-2xl sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted-foreground">{category}</p>
              <Dialog.Title className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{entry.name}</Dialog.Title>
            </div>
            <Dialog.Close render={<Button variant="outline" size="icon" />} className="-mt-1 shrink-0" aria-label="Close">
              <X aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-2 text-muted-foreground">{entry.description}</Dialog.Description>

          <figure className="mt-5">
            <div className="rounded-lg border border-border bg-background p-2 sm:p-3">
              <img
                src={screenshot}
                alt={`${entry.name} controls in SoundDesk macOS Native Preview`}
                className="mx-auto block max-h-[min(20rem,38dvh)] max-w-full object-contain"
                decoding="async"
              />
            </div>
            {/*<figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-muted-foreground">*/}
            {/*  <span>macOS Native Preview</span>*/}
            {/*  <a*/}
            {/*    className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline"*/}
            {/*    href={screenshot}*/}
            {/*    target="_blank"*/}
            {/*    rel="noopener noreferrer"*/}
            {/*    aria-label={`Open full-size ${entry.name} screenshot (opens in a new tab)`}*/}
            {/*  >*/}
            {/*    Open full-size screenshot <ExternalLink size={13} aria-hidden="true" />*/}
            {/*  </a>*/}
            {/*</figcaption>*/}
          </figure>

          <h3 className="mt-5 font-bold">Features</h3>
          <ul className="mt-2 list-disc space-y-1.5 ps-5 text-muted-foreground marker:text-primary">
            {entry.capabilities.map(capability => <li key={capability}>{capability}</li>)}
          </ul>
        </Dialog.Popup>
      </Dialog.Viewport>
    </Dialog.Portal>
  );
}

export function CatalogSection({ kind, title, groups }: CatalogSectionProps) {
  const id = `${kind}-catalog`;
  const tiles = useMemo(() => groups.flatMap(({ name: category, badgeClassName, entries }) =>
    entries.map(entry => ({ selection: { entry, category }, badgeClassName })),
  ), [groups]);

  return (
    <section id={id} className="shell section-spacing" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      <Dialog.Root<CatalogSelection>>
        {({ payload }) => (
          <>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
              {tiles.map(({ selection, badgeClassName }) => {
                const { id: unitId, name, description, icon: Icon } = selection.entry;
                const entryId = `${id}-${unitId}`;

                return (
                  <li key={unitId}>
                    <Dialog.Trigger
                      payload={selection}
                      aria-labelledby={`${entryId}-title`}
                      aria-describedby={`${entryId}-description`}
                      className="group flex h-full w-full cursor-pointer flex-col rounded-2xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/45 hover:bg-primary/6 sm:p-6"
                    >
                      <span className="flex w-full items-start justify-between gap-3" aria-hidden="true">
                        <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", badgeClassName)}>
                          <Icon size={22} strokeWidth={1.75} />
                        </span>
                        <ChevronRight size={18} className="text-muted-foreground group-hover:text-primary" />
                      </span>
                      <span id={`${entryId}-title`} className="mt-4 font-display text-lg font-bold leading-tight tracking-tight">
                        {name}
                      </span>
                      <span id={`${entryId}-description`} className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </span>
                    </Dialog.Trigger>
                  </li>
                );
              })}
            </ul>
            {payload && <CatalogDetails kind={kind} {...payload} />}
          </>
        )}
      </Dialog.Root>
    </section>
  );
}
