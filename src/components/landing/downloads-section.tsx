import { useState } from "react";
import { DownloadCardContent } from "@/components/download-card";
import { Card } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { base, repository } from "@/lib/site";

const releaseTag = "v0.2.0";
const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
const releaseDownloadUrl = `${repository}/releases/download/${releaseTag}`;
const releaseDownloads = {
  macos: {
    platform: "macOS",
    icon: "apple",
    packages: [
      {
        details: "Native Preview DMG (Apple Silicon)",
        fileName: `SoundDesk-Native-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 203_588_835,
        sha256: "a28ac783ddf54954dbe40accba08ab786db7ff228cab7c257a33711e03b05a8e",
      },
      {
        details: "DMG (Apple Silicon)",
        fileName: `SoundDesk-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 200_603_607,
        sha256: "a99a24f3477c89a8c7475deeaa3f450eeabc6f0989188ea4c2d4a8ba616ad91d",
      },
    ],
  },
  windows: {
    platform: "Windows",
    icon: "windows",
    packages: [{
      details: "ZIP (x64)",
      fileName: `SoundDesk-${releaseTag}-windows-x86_64.zip`,
      sizeBytes: 193_833_289,
      sha256: "c54846c7d89c9552bd2a9a9290ec6079937c9b6af54918bf8204377633901116",
    }],
  },
  linux: {
    platform: "Linux",
    icon: "linux",
    packages: [
      {
        details: "AppImage (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.AppImage`,
        sizeBytes: 238_881_272,
        sha256: "83790e526ff30d5a400bba2d5a2cc4dfe46423c393488bd846ae154b2f1afe96",
      },
      {
        details: "Flatpak (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.flatpak`,
        sizeBytes: 174_869_808,
        sha256: "4c1119b0298d7abf5cef81584499e447980834b9589564f3b86a9287ec4c37a9",
      },
      {
        details: "Tarball (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.tar.gz`,
        sizeBytes: 236_930_522,
        sha256: "b94d38c9e21a0241b827629ff6aa001893de57d198633636894264d4c3ca4b0e",
      },
    ],
  },
};
const platformDownloads = Object.entries(releaseDownloads);

type PlatformNavigator = Pick<Navigator, "platform" | "userAgent" | "maxTouchPoints"> & {
  userAgentData?: { platform?: string };
};

function detectPlatform(browser: PlatformNavigator) {
  const platform = `${browser.userAgentData?.platform ?? ""} ${browser.platform} ${browser.userAgent}`;
  if (/Android|CrOS|Chrome OS|iPhone|iPad|iPod/i.test(platform)) return undefined;
  if (browser.platform === "MacIntel" && browser.maxTouchPoints > 1) return undefined;
  if (/Windows|Win32|Win64/i.test(platform)) return "windows";
  if (/Macintosh|MacIntel|MacPPC|macOS|Mac OS/i.test(platform)) return "macos";
  if (/Linux/i.test(platform)) return "linux";
  return undefined;
}

export function DownloadsSection() {
  const [initialPlatform] = useState(() => detectPlatform(navigator) ?? "macos");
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
                    href={`${releaseDownloadUrl}/${download.fileName}`}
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
