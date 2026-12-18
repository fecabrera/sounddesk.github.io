import { useState } from "react";
import { DownloadCardContent } from "@/components/download-card";
import { Card } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { base, repository } from "@/lib/site";

const releaseTag = "v0.1.5";
const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
const releaseDownloads = {
  macos: {
    platform: "macOS",
    icon: "apple",
    packages: [{
      details: "DMG (Apple Silicon)",
      fileSuffix: "macos-arm64.dmg",
      sizeBytes: 197_969_294,
      sha256: "76d71a99f67dc052c40d6401f34c37689af4021bdad083d7c75f149b6a89aa7b",
    }],
  },
  windows: {
    platform: "Windows",
    icon: "windows",
    packages: [{
      details: "ZIP (x64)",
      fileSuffix: "windows-x86_64.zip",
      sizeBytes: 191_727_312,
      sha256: "282303c7a0901cf81a4fea6c22867f7e26de1486195cf28b8f5dfaee191d13be",
    }],
  },
  linux: {
    platform: "Linux",
    icon: "linux",
    packages: [
      {
        details: "AppImage (x64)",
        fileSuffix: "linux-x86_64.AppImage",
        sizeBytes: 219_208_184,
        sha256: "79e8c3536f0940d85d939c04f76df12a00844c3d423d2b9a6a5d05c748ea03ba",
      },
      {
        details: "Flatpak (x64)",
        fileSuffix: "linux-x86_64.flatpak",
        sizeBytes: 172_917_424,
        sha256: "93cbaedf012010fdfbbffee1e2784bed0a5261bee883edd7d0c089448abd14c7",
      },
      {
        details: "Tarball (x64)",
        fileSuffix: "linux-x86_64.tar.gz",
        sizeBytes: 217_039_046,
        sha256: "f7ab14e7460e5d11157230a99bb46d9da2c3b6ecd3c3438f32e4ca1e114fbe7f",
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
  const [linuxFileSuffix, setLinuxFileSuffix] = useState(releaseDownloads.linux.packages[0].fileSuffix);

  return (
    <section id="downloads" className="flex min-w-0 flex-col" aria-labelledby="downloads-heading">
      <Card.Root className="flex-1">
        <Card.Header>
          <Card.Title id="downloads-heading">
            Downloads <span className="text-primary">{releaseTag}</span>
          </Card.Title>
        </Card.Header>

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
              const picker = os === "linux" ? { packages, onChange: setLinuxFileSuffix } : undefined;
              const download = picker
                ? packages.find(option => option.fileSuffix === linuxFileSuffix) ?? packages[0]
                : packages[0];

              return (
                <Tabs.Content key={os} value={os}>
                  <DownloadCardContent
                    {...download}
                    platform={platform}
                    iconSrc={`${base}images/platforms/${icon}.svg`}
                    href={`${repository}/releases/download/${releaseTag}/SoundDesk-${releaseTag}-${download.fileSuffix}`}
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
      </Card.Root>
    </section>
  );
}
