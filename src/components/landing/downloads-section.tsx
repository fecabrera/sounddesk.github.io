import { Download } from "lucide-react";
import { DownloadCard } from "@/components/download-card";
import { SectionCard } from "@/components/ui/section-card";
import { base, repository } from "@/lib/site";

const releaseTag = "v0.1.1";
const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
const releaseDownloads = [
  {
    platform: "macOS",
    icon: "apple",
    details: "Apple silicon · DMG",
    fileSuffix: "macos-arm64.dmg",
    sha256: "badfecdc491c5ea368967b327938394554df1e9b4271429bf2fe8c130ac71090",
  },
  {
    platform: "Windows",
    icon: "windows",
    details: "x64 · ZIP",
    fileSuffix: "windows-x86_64.zip",
    sha256: "7e4866fe8a8f5fff528ce8f026a0dceb8829b176018980629c667a2ec8e30319",
  },
  {
    platform: "Linux",
    icon: "linux",
    details: "x64 · Tarball",
    fileSuffix: "linux-x86_64.tar.gz",
    sha256: "d2fd433ef3d7ceb966da9e43c81d7e93c9a87f46a0bbb34f5c38521bc49ffce6",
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
