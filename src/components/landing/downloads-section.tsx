import { useState } from "react";
import { DownloadCard } from "@/components/download-card";
import { Card } from "@/components/ui/card";
import { base, repository } from "@/lib/site";

const releaseTag = "v0.1.4";
const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
const releaseDownloads = [
  {
    os: "macos",
    platform: "macOS",
    icon: "apple",
    details: "DMG (Apple Silicon)",
    fileSuffix: "macos-arm64.dmg",
    sha256: "71efd0bdb27e500b2b5b1545a792c6f5a35a2203bfd69288ba8cf57722bb6ba3",
  },
  {
    os: "windows",
    platform: "Windows",
    icon: "windows",
    details: "ZIP (x64)",
    fileSuffix: "windows-x86_64.zip",
    sha256: "cd3e826367798047b286f8dded5f6b097b206aa1eb2c20691af49c20857742cf",
  },
  {
    os: "linux",
    platform: "Linux",
    icon: "linux",
    details: "AppImage (x64)",
    fileSuffix: "linux-x86_64.AppImage",
    sha256: "5c5dc3ae8cde3573fca5176328149261b1e393989a0c04e77aa26b42a1399e7c",
  },
  {
    os: "linux",
    platform: "Linux",
    icon: "linux",
    details: "Flatpak (x64)",
    fileSuffix: "linux-x86_64.flatpak",
    sha256: "95db69ca709e9d58b3c287a0fdeefed96a3e4c040fcbf4622e5d079f64a02bb7",
  },
  {
    os: "linux",
    platform: "Linux",
    icon: "linux",
    details: "Tarball (x64)",
    fileSuffix: "linux-x86_64.tar.gz",
    sha256: "0e41cd95dc1d19e9bb44b62881b285699f1a9ee1d4f6dd1babf9339bcfb41eba",
  },
];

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
  const [fileSuffix, setFileSuffix] = useState(() => {
    const os = detectPlatform(navigator);
    return (releaseDownloads.find(option => option.os === os) ?? releaseDownloads[0]).fileSuffix;
  });
  const download = releaseDownloads.find(option => option.fileSuffix === fileSuffix) ?? releaseDownloads[0];

  return (
    <section id="downloads" className="flex min-w-0 flex-col" aria-labelledby="downloads-heading">
      <Card.Root className="flex-1">
        <Card.Header>
          <Card.Title id="downloads-heading">
            Downloads <span className="text-primary">{releaseTag}</span>
          </Card.Title>
        </Card.Header>

        <DownloadCard
          className="mt-6"
          platform={download.platform}
          details={download.details}
          iconSrc={`${base}images/platforms/${download.icon}.svg`}
          href={`${repository}/releases/download/${releaseTag}/SoundDesk-${releaseTag}-${download.fileSuffix}`}
          sha256={download.sha256}
          fileSuffix={download.fileSuffix}
          packages={releaseDownloads}
          onPackageChange={setFileSuffix}
        />

        <a className="mt-5 inline-block text-sm text-center text-primary underline underline-offset-4" href={releaseUrl}>
          Release notes
        </a>
      </Card.Root>
    </section>
  );
}
