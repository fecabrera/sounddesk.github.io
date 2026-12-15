import { useState } from "react";
import { DownloadCard } from "@/components/download-card";
import { Card } from "@/components/ui/card";
import { base, repository } from "@/lib/site";

const releaseTag = "v0.1.5";
const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
const releaseDownloads = [
  {
    os: "macos",
    platform: "macOS",
    icon: "apple",
    details: "DMG (Apple Silicon)",
    fileSuffix: "macos-arm64.dmg",
    sha256: "76d71a99f67dc052c40d6401f34c37689af4021bdad083d7c75f149b6a89aa7b",
  },
  {
    os: "windows",
    platform: "Windows",
    icon: "windows",
    details: "ZIP (x64)",
    fileSuffix: "windows-x86_64.zip",
    sha256: "282303c7a0901cf81a4fea6c22867f7e26de1486195cf28b8f5dfaee191d13be",
  },
  {
    os: "linux",
    platform: "Linux",
    icon: "linux",
    details: "AppImage (x64)",
    fileSuffix: "linux-x86_64.AppImage",
    sha256: "79e8c3536f0940d85d939c04f76df12a00844c3d423d2b9a6a5d05c748ea03ba",
  },
  {
    os: "linux",
    platform: "Linux",
    icon: "linux",
    details: "Flatpak (x64)",
    fileSuffix: "linux-x86_64.flatpak",
    sha256: "93cbaedf012010fdfbbffee1e2784bed0a5261bee883edd7d0c089448abd14c7",
  },
  {
    os: "linux",
    platform: "Linux",
    icon: "linux",
    details: "Tarball (x64)",
    fileSuffix: "linux-x86_64.tar.gz",
    sha256: "f7ab14e7460e5d11157230a99bb46d9da2c3b6ecd3c3438f32e4ca1e114fbe7f",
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
