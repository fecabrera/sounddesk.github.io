import { useState } from "react";
import { DownloadCardContent } from "@/components/download-card";
import { Card } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { getDownloadUrl, releaseDownloads, releaseTag, releaseUrl, type DownloadPlatform } from "@/lib/downloads";
import { base } from "@/lib/site";

const platformDownloads = Object.entries(releaseDownloads);

export function DownloadsSection({ initialPlatform = "macos" }: { initialPlatform?: DownloadPlatform }) {
  const [selectedFiles, setSelectedFiles] = useState<Partial<Record<string, string>>>({});

  return (
    <section id="downloads" className="flex min-w-0 flex-col" aria-labelledby="downloads-heading">
      {/*<Card.Root className="flex-1">*/}
      {/*  <Card.Header>*/}
          <h2 id="downloads-heading">
            Downloads <span className="text-primary">{releaseTag}</span>
          </h2>
        {/*</Card.Header>*/}

        <Card.Root variant="inset" className="mt-6">
          <Tabs.Root defaultValue={initialPlatform}>
            <Tabs.Bar className="border-b border-border px-3 py-2">
              <Tabs.List aria-label="Download platform" activateOnFocus>
                {platformDownloads.map(([os, { platform }]) => (
                  <Tabs.Trigger key={os} value={os}>{platform}</Tabs.Trigger>
                ))}
              </Tabs.List>
            </Tabs.Bar>

            {platformDownloads.map(([os, { platform, icon, packages }]) => {
              const download = packages.find(option => option.fileName === selectedFiles[os]) ?? packages[0];
              const picker = packages.length > 1 ? {
                packages,
                onChange: (fileName: string) => setSelectedFiles(files => ({ ...files, [os]: fileName })),
              } : undefined;

              return (
                <Tabs.Content key={os} value={os}>
                  <DownloadCardContent
                    {...download}
                    platform={platform}
                    iconSrc={`${base}images/platforms/${icon}.svg`}
                    href={getDownloadUrl(download.fileName)}
                    picker={picker}
                  />
                </Tabs.Content>
              );
            })}
          </Tabs.Root>
        </Card.Root>

        <a className="mt-5 inline-block text-sm text-center text-primary underline underline-offset-4" href={releaseUrl}>
          Release notes
        </a>
       {/*</Card.Root>*/}
    </section>
  );
}
