import { repository } from "@/lib/site";

export const releaseTag = "v0.2.2";
export const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
export const releaseDownloads = {
  macos: {
    platform: "macOS",
    icon: "apple",
    packages: [
      {
        details: "Native Preview DMG (Apple Silicon)",
        fileName: `SoundDesk-Native-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 204_786_734,
        sha256: "2a42d119e2b7b725ce90eba563396fc5a091274ad2304240d0de6474fe69f401",
      },
      {
        details: "DMG (Apple Silicon)",
        fileName: `SoundDesk-${releaseTag}-macos-arm64.dmg`,
        sizeBytes: 203_306_273,
        sha256: "d9f09cadfb6cafd4e366a2b70c4e8c643662f8710f58101ffed9a184f94403b3",
      },
    ],
  },
  windows: {
    platform: "Windows",
    icon: "windows",
    packages: [{
      details: "ZIP (x64)",
      fileName: `SoundDesk-${releaseTag}-windows-x86_64.zip`,
      sizeBytes: 196_667_741,
      sha256: "45e1bcb365e2c9036e3ae7abe01392c637055a1d1b9c63c8ef318b6fad6930d8",
    }],
  },
  linux: {
    platform: "Linux",
    icon: "linux",
    packages: [
      {
        details: "AppImage (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.AppImage`,
        sizeBytes: 241_641_976,
        sha256: "0bb0003d169b7557b4dbb2764f44023107a0f54ff1a5afb20b2464b9bc2a1e4d",
      },
      {
        details: "Flatpak (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.flatpak`,
        sizeBytes: 177_733_624,
        sha256: "4c9375190696d888e2e5195a6f8b8c9b1e1b6ab4ff7bd8399ce8af4500ba02a0",
      },
      {
        details: "Tarball (x64)",
        fileName: `SoundDesk-${releaseTag}-linux-x86_64.tar.gz`,
        sizeBytes: 239_744_638,
        sha256: "21f2abd2df1d3632efd49bbebfc226c9b2d5f7072e68723c4ca1682c27182c40",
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
