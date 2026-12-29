import { repository } from "@/lib/site";

export const releaseTag = "v0.2.3";
export const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
export const releaseDownloads = {
  macos: {
    platform: "macOS",
    icon: "apple",
    packages: [
      {
        details: "Native Preview DMG (Apple Silicon)",
        fileName: `SoundDesk-Native-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 207_184_737,
        sha256: "527e7af52050b3c8ba363173f49ce5dcf02e89c7dfbce533a67f26201fe912fe",
      },
      {
        details: "DMG (Apple Silicon)",
        fileName: `SoundDesk-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 203_228_660,
        sha256: "7c88055efb9eebe70f9f1fa2b1608af4bedec95e578e2bc6db73e0d9dc3a27b9",
      },
    ],
  },
  windows: {
    platform: "Windows",
    icon: "windows",
    packages: [{
      details: "ZIP (x64)",
      fileName: `SoundDesk-${releaseTag}-windows-x86_64.zip`,
      sizeBytes: 196_897_776,
      sha256: "6ec01a44d7c684908406a4060fc1cdcf37ceee6cca770a18211b9e0d8a2fea7c",
    }],
  },
  linux: {
    platform: "Linux",
    icon: "linux",
    packages: [
      {
        details: "AppImage (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.AppImage`,
        sizeBytes: 241_863_160,
        sha256: "bba50c8a904e6526c38f2a9ba09b3369fd82d94c0c8172479374c18ba5ec524b",
      },
      {
        details: "Flatpak (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.flatpak`,
        sizeBytes: 177_921_184,
        sha256: "535ff10a3f9619617935f5beab196b6cdb705379ba224dad171b76e6c31227bc",
      },
      {
        details: "Tarball (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.tar.gz`,
        sizeBytes: 239_954_421,
        sha256: "8d4fe56e6b41de2f464ca6459fed460b472b026cf2d7b2367c05cefd9dee3c99",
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
  if (/Linux/i.test(platform)) return "linux";
  return undefined;
}
