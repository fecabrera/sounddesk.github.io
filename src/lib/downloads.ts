import { repository } from "@/lib/site";

export const releaseTag = "v0.2.1";
export const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
export const releaseDownloads = {
  macos: {
    platform: "macOS",
    icon: "apple",
    packages: [
      {
        details: "Native Preview DMG (Apple Silicon)",
        fileName: `SoundDesk-Native-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 201_776_160,
        sha256: "9357cec427dcc5e12a7516766a6d839ebcd582ca27e60d566b8cbba78c455595",
      },
      {
        details: "DMG (Apple Silicon)",
        fileName: `SoundDesk-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 199_493_090,
        sha256: "53df4d6baadcd947e4b9f987d9d0593ee504d3da761cff9405bc36c6fe1f6300",
      },
    ],
  },
  windows: {
    platform: "Windows",
    icon: "windows",
    packages: [{
      details: "ZIP (x64)",
      fileName: `SoundDesk-${releaseTag}-windows-x86_64.zip`,
      sizeBytes: 193_897_339,
      sha256: "f70a6d152849876bfd8d45dbdbb3d47e0b7847934b233627b5377288b4e37917",
    }],
  },
  linux: {
    platform: "Linux",
    icon: "linux",
    packages: [
      {
        details: "AppImage (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.AppImage`,
        sizeBytes: 238_885_368,
        sha256: "b9527f119ca8490a5e601213bb6f270b7a53ef8a378291e18d69b3aadac668e3",
      },
      {
        details: "Flatpak (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.flatpak`,
        sizeBytes: 174_921_440,
        sha256: "a9df1917c170665fc62cbb80d3f3f4269c148a570e874bd8f132c61e1b6163fb",
      },
      {
        details: "Tarball (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.tar.gz`,
        sizeBytes: 236_979_407,
        sha256: "dc1d99e60c9d8275f449f050bc4337b620d0a2c7ea81730298dbbdc8ab7f415d",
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
