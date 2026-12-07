import { useState } from "react";
import { DownloadCard } from "@/components/download-card";
import { SectionCard } from "@/components/ui/section-card";
import { base, repository } from "@/lib/site";

const releaseTag = "v0.1.2";
const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
const releaseDownloads = [
  {
    platform: "macOS",
    icon: "apple",
    details: "Apple silicon · DMG",
    fileSuffix: "macos-arm64.dmg",
    sha256: "fecc02dc92db155daec583c79a2dbcb25129ce7c9d04d4bb602700a4ba4049be",
  },
  {
    platform: "Windows",
    icon: "windows",
    details: "x64 · ZIP",
    fileSuffix: "windows-x86_64.zip",
    sha256: "a3ccd885158bbc3f65dd6d128178f5e9c80cfea82f8aadfe473bfeca0c935e01",
  },
  {
    platform: "Linux",
    icon: "linux",
    details: "x64 · Tarball",
    fileSuffix: "linux-x86_64.tar.gz",
    sha256: "19df99441fca52247e079af64a6404e11196a24e820ae5742e4bc01347bf3d59",
  },
];

type PlatformNavigator = Pick<Navigator, "platform" | "userAgent" | "maxTouchPoints"> & {
  userAgentData?: { platform?: string };
};

function detectPlatform(browser: PlatformNavigator) {
  const platform = `${browser.userAgentData?.platform ?? ""} ${browser.platform} ${browser.userAgent}`;
  if (/Android|CrOS|Chrome OS|iPhone|iPad|iPod/i.test(platform)) return undefined;
  if (browser.platform === "MacIntel" && browser.maxTouchPoints > 1) return undefined;
  if (/Windows|Win32|Win64/i.test(platform)) return "Windows";
  if (/Macintosh|MacIntel|MacPPC|macOS|Mac OS/i.test(platform)) return "macOS";
  if (/Linux/i.test(platform)) return "Linux";
  return undefined;
}

export function DownloadsSection() {
  const [platform, setPlatform] = useState<string>(() => detectPlatform(navigator) ?? releaseDownloads[0].platform);
  const download = releaseDownloads.find(option => option.platform === platform) ?? releaseDownloads[0];

  return (
    <section id="downloads" className="flex min-w-0 flex-col" aria-labelledby="downloads-heading">
      <SectionCard.Root className="flex-1">
        <SectionCard.Header id="downloads-heading">
          Downloads <span className="text-primary">{releaseTag}</span>
        </SectionCard.Header>

        <DownloadCard
          className="mt-6"
          platform={download.platform}
          details={download.details}
          iconSrc={`${base}images/platforms/${download.icon}.svg`}
          href={`${repository}/releases/download/${releaseTag}/SoundDesk-${releaseTag}-${download.fileSuffix}`}
          sha256={download.sha256}
          platforms={releaseDownloads}
          onPlatformChange={setPlatform}
        />

        <a className="mt-5 inline-block text-sm text-center text-primary underline underline-offset-4" href={releaseUrl}>
          Release details on GitHub
        </a>
      </SectionCard.Root>
    </section>
  );
}
