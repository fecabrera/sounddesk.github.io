import { Download } from "lucide-react";
import { DownloadCard } from "@/components/download-card";
import { SectionCard } from "@/components/ui/section-card";
import { base, repository } from "@/lib/site";

const releaseTag = "v0.1.0";
const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
const releaseDownloads = [
  {
    platform: "macOS",
    icon: "apple",
    details: "Apple silicon · DMG",
    fileSuffix: "macos-arm64.dmg",
    sha256: "69519441b354f1ccec7258a83ebbea5d488a4b5fcbe121f5ee09ef9b778f4ed6",
  },
  {
    platform: "Windows",
    icon: "windows",
    details: "x64 · ZIP",
    fileSuffix: "windows-x86_64.zip",
    sha256: "c7d658c2b04b37d3b3a7d5ac96806359cc13685aeaaf96856ee71dcfb4189d6e",
  },
  {
    platform: "Linux",
    icon: "linux",
    details: "x64 · Tarball",
    fileSuffix: "linux-x86_64.tar.gz",
    sha256: "e93b72065a572e674cd99e3ac2b208969aa4b2144355c62fc40f7e234df5a44b",
  },
];

export function DownloadsSection() {
  return (
    <section id="downloads" className="shell section-spacing" aria-labelledby="downloads-heading">
      <SectionCard.Root>
        <SectionCard.Header icon={Download} id="downloads-heading">
          Downloads <span className="text-primary">{releaseTag}</span>
        </SectionCard.Header>
        <ul role="list" className="mt-6 grid gap-3 md:grid-cols-3">
          {releaseDownloads.map(({ platform, icon, details, fileSuffix, sha256 }) => (
            <DownloadCard
              key={platform}
              platform={platform}
              details={details}
              iconSrc={`${base}images/platforms/${icon}.svg`}
              href={`${repository}/releases/download/${releaseTag}/SoundDesk-${releaseTag}-${fileSuffix}`}
              sha256={sha256}
            />
          ))}
        </ul>
        <a className="mt-5 inline-block text-sm text-primary underline underline-offset-4" href={releaseUrl}>
          Release details on GitHub
        </a>
      </SectionCard.Root>
    </section>
  );
}
