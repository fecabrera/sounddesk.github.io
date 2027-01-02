import { repository } from "@/lib/site";

export const releaseTag = "v0.2.4";
export const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
export const releaseDownloads = {
  macos: {
    platform: "macOS",
    icon: "apple",
    packages: [
      {
        details: "Native Preview DMG (Apple Silicon)",
        fileName: `SoundDesk-Native-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 206_361_171,
        sha256: "24013d11bdb24ee6bb47d0243b8afb70674f9cde89bfd7257d7ce47b8b132ba8",
      },
      {
        details: "DMG (Apple Silicon)",
        fileName: `SoundDesk-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 201_581_215,
        sha256: "3b2ff8ce3bd4742271c610e0b01b60b51a64531307d7c6c0e8c0e54ea7518043",
      },
    ],
  },
  windows: {
    platform: "Windows",
    icon: "windows",
    packages: [{
      details: "ZIP",
      fileName: `SoundDesk-${releaseTag}-windows-x86_64.zip`,
      sizeBytes: 197_000_288,
      sha256: "6ff5939a37567b815eaa40459d47c61fce2efef2f2e7df58fa9b4ceb42501fbd",
    }],
  },
  linuxX64: {
    platform: "Linux (x86_64)",
    icon: "linux",
    packages: [
      {
        details: "AppImage",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.AppImage`,
        sizeBytes: 241_957_368,
        sha256: "abe109005545ba10864c5425e6ec71e448dc97c1fe230fb3a4a57ae9b55cd1b5",
      },
      {
        details: "Flatpak",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.flatpak`,
        sizeBytes: 178_000_232,
        sha256: "1dee93134b7513d0d25ece3e988a03763bd2ace1a8bf7351b9c172e9f366b0c4",
      },
      {
        details: "Tarball",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.tar.gz`,
        sizeBytes: 240_066_943,
        sha256: "28f34fcd9a34df608f18a735f180154b407651e81e719791fcfca111620fe337",
      },
    ],
  },
  linuxArm64: {
    platform: "Linux (ARM64)",
    icon: "linux",
    packages: [
      {
        details: "AppImage",
        fileName: `SoundDesk-${releaseTag}-linux-arm64.AppImage`,
        sizeBytes: 240_560_648,
        sha256: "d5e24eb663efe76dd15ee67707003555822e77630beaff9329834d5cfb4efcb5",
      },
      {
        details: "Flatpak",
        fileName: `SoundDesk-${releaseTag}-linux-arm64.flatpak`,
        sizeBytes: 177_023_368,
        sha256: "c9b62456b244d46b243bd008e6841c84a9a7a7ed7bef3aa7d3f33b1c3ec0ba8c",
      },
      {
        details: "Tarball",
        fileName: `SoundDesk-${releaseTag}-linux-arm64.tar.gz`,
        sizeBytes: 238_335_366,
        sha256: "3badb7f9510b8b79bb872509fa41543d682aed2e3ac4a0030c8621ced1e2ec13",
      },
    ],
  },
};
export type DownloadPlatform = keyof typeof releaseDownloads;

export function getDownloadUrl(fileName: string) {
  return `${repository}/releases/download/${releaseTag}/${fileName}`;
}

type PlatformNavigator = Pick<Navigator, "platform" | "userAgent" | "maxTouchPoints"> & {
  userAgentData?: { platform?: string };
};

export function detectPlatform(browser: PlatformNavigator): DownloadPlatform | undefined {
  const platform = `${browser.userAgentData?.platform ?? ""} ${browser.platform} ${browser.userAgent}`;
  if (/Android|CrOS|Chrome OS|iPhone|iPad|iPod/i.test(platform)) return undefined;
  if (browser.platform === "MacIntel" && browser.maxTouchPoints > 1) return undefined;
  if (/Windows|Win32|Win64/i.test(platform)) return "windows";
  if (/Macintosh|MacIntel|MacPPC|macOS|Mac OS/i.test(platform)) return "macos";
  if (/Linux/i.test(platform)) return /\b(?:aarch64|arm64)\b/i.test(platform) ? "linuxArm64" : "linuxX64";
  return undefined;
}
