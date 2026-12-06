import { Download } from "lucide-react";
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
