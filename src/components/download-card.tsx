import { Menu } from "@base-ui/react/menu";
import { cva } from "class-variance-authority";
import { Check, ChevronDown, Copy, Download } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { InputGroup } from "@/components/ui/input-group";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import {ButtonLink} from "@/components/ui/button";

const downloadCardStyles = cva("flex min-w-0 flex-col rounded-lg border border-border bg-background/35");
const downloadActionStyles = cva(
  "flex items-center transition-colors",
  {
    variants: {
      part: {
        download: "min-w-0 flex-1 gap-3 rounded-tl-lg p-4",
        picker: "w-11 shrink-0 justify-center rounded-tr-lg border-l border-border text-primary data-popup-open:bg-primary/12",
      },
    },
  },
);
const platformMenuStyles = cva("flex-col min-w-40 rounded-lg border border-border bg-[#1b1f16] p-1 shadow-lg");
const platformItemStyles = cva(
  "flex items-center cursor-default rounded-md gap-3 px-3 py-2 text-sm outline-none data-highlighted:bg-primary/12 data-highlighted:text-primary",
);
const checksumStyles = cva("flex flex-col gap-2 border-t border-border px-4 py-3 text-xs text-muted-foreground");

type DownloadPackage = {
  fileSuffix: string;
  platform: string;
  details: string;
};

type DownloadCardProps = DownloadPackage & {
  iconSrc: string;
  href: string;
  sha256: string;
  className?: string;
  packages: readonly DownloadPackage[];
  onPackageChange: (fileSuffix: string) => void;
};

function DownloadChecksum({ packageName, sha256 }: { packageName: string; sha256: string }) {
  const inputId = useId();
  const buttonId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const copyResetTimer = useRef<number>(undefined);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copied = copyStatus === "copied";

  useEffect(() => () => window.clearTimeout(copyResetTimer.current), []);

  async function copyChecksum() {
    try {
      await navigator.clipboard.writeText(sha256);
      if (!inputRef.current) return;
      window.clearTimeout(copyResetTimer.current);
      setCopyStatus("copied");
      copyResetTimer.current = window.setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      window.clearTimeout(copyResetTimer.current);
      inputRef.current?.focus();
      inputRef.current?.select();
      setCopyStatus("failed");
    }
  }

  return (
    <div className={checksumStyles()}>
      <label htmlFor={inputId} className="font-medium">
        <span className="sr-only">{packageName} </span>SHA-256
      </label>

      <InputGroup.Root className="mt-1">
        <InputGroup.Input
          ref={inputRef}
          id={inputId}
          value={sha256}
          readOnly
          spellCheck={false}
          className="font-mono"
        />
        <Tooltip.Root open={copied} triggerId={buttonId} disableHoverablePopup>
          <Tooltip.Trigger
            id={buttonId}
            render={<InputGroup.Button className="w-10" />}
            onClick={copyChecksum}
            closeOnClick={false}
            aria-label={`Copy ${packageName} SHA-256 checksum`}
            title={copied ? undefined : "Copy checksum"}
          >
            <Copy size={16} aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Content className="pointer-events-none" aria-hidden="true">
            <Check size={14} className="shrink-0" aria-hidden="true" />
            Copied
          </Tooltip.Content>
        </Tooltip.Root>
      </InputGroup.Root>
      <p role="status" className={copyStatus === "failed" ? "mt-2" : "sr-only"}>
        {copied && "Checksum copied."}
        {copyStatus === "failed" && "Copy the selected checksum manually."}
      </p>
    </div>
  );
}

export function DownloadCard({
  fileSuffix, platform, details, iconSrc, href, sha256, className, packages, onPackageChange,
}: DownloadCardProps) {
  const packageName = `${platform} (${details})`;

  return (
    <div className={cn(downloadCardStyles(), className)}>
      <div role="group" aria-label="Download controls" className="flex">
        <div className={downloadActionStyles({ part: "download" })}>
          <img src={iconSrc} width="24" height="24" alt="" className="size-6 shrink-0 object-contain invert" />

          <span className="min-w-0 flex-1" aria-live="polite">
            {/*<span className="flex items-baseline gap-1 grow" aria-live="polite">*/}
              <span className="block font-semibold">{platform}</span>
              {/*<span className="text-muted-foreground">·</span>*/}
              <span className="text-sm text-muted-foreground">{details}</span>
            {/*</span>*/}
          </span>

          <ButtonLink href={href} aria-label={`Download for ${packageName}`}>
            <Download className="shrink-0" aria-hidden="true" /> Download
          </ButtonLink>
        </div>

        <Menu.Root modal={false}>
          <Menu.Trigger className={downloadActionStyles({ part: "picker" })} aria-label="Choose download package">
            <ChevronDown size={18} aria-hidden="true" />
          </Menu.Trigger>

          <Menu.Portal>
            <Menu.Positioner align="end" sideOffset={8} className="z-30">
              <Menu.Popup className={platformMenuStyles()}>
                <Menu.RadioGroup value={fileSuffix} onValueChange={onPackageChange}>
                  {packages.map(option => (
                    <Menu.RadioItem
                      key={option.fileSuffix}
                      value={option.fileSuffix}
                      closeOnClick
                      className={platformItemStyles()}
                    >
                      <div className="grow">
                        <span className="block font-medium">{option.platform}</span>
                        <span className="block text-xs text-muted-foreground">{option.details}</span>
                      </div>

                      <Menu.RadioItemIndicator className="text-primary">
                        <Check size={16} aria-hidden="true" />
                      </Menu.RadioItemIndicator>
                    </Menu.RadioItem>
                  ))}
                </Menu.RadioGroup>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>

      <DownloadChecksum key={fileSuffix} packageName={packageName} sha256={sha256} />
    </div>
  );
}
