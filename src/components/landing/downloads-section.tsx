import { useState } from "react";
import { DownloadCard } from "@/components/download-card";
import { Card } from "@/components/ui/card";
import { base, repository } from "@/lib/site";

const releaseTag = "v0.1.3";
const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
const releaseDownloads = [
  {
    os: "macos",
    platform: "macOS",
    icon: "apple",
    details: "DMG (Apple Silicon)",
    fileSuffix: "macos-arm64.dmg",
    sha256: "151b9f27bf16c4c96af428dccc72e4f51ee67a440d016e30fa60b517fab6e331",
  },
  {
    os: "windows",
    platform: "Windows",
    icon: "windows",
    details: "ZIP (x64)",
    fileSuffix: "windows-x86_64.zip",
    sha256: "0c9c31a64cf8bc460c5bc5673b8c93f72b8a78d32eb2d834ad3d36d34836c3ea",
  },
  {
    os: "linux",
    platform: "Linux",
    icon: "linux",
    details: "AppImage (x64)",
    fileSuffix: "linux-x86_64.AppImage",
    sha256: "d9dfe3d54b3874d239652686cc9446f9837c7bc70d248efa94559a6744a3c953",
  },
  {
    os: "linux",
    platform: "Linux",
    icon: "linux",
    details: "Flatpak (x64)",
    fileSuffix: "linux-x86_64.flatpak",
    sha256: "4c916804e20d21291ed5c8733247a3832c82b31becf9d3653498fc7c2070d3a1",
  },
  {
    os: "linux",
    platform: "Linux",
    icon: "linux",
    details: "Tarball (x64)",
    fileSuffix: "linux-x86_64.tar.gz",
    sha256: "76e0451824eca4e3417f811e438c4d1ac09999666d181a76b725c352b52c03e0",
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
