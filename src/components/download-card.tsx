import { cva } from "class-variance-authority";
import { Check, ChevronDown, Copy, Download } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Card } from "@/components/ui/card";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { InputGroup } from "@/components/ui/input-group";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const downloadActionStyles = cva(
  "flex items-center transition-colors",
  {
    variants: {
      part: {
        download: "min-w-0 flex-1 gap-3 rounded-tl-lg p-4",
        picker: "w-[calc(--spacing(11)-1px)] shrink-0 justify-center text-primary focus-visible:-outline-offset-4 data-popup-open:bg-primary/12",
      },
    },
  },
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
    <Card.Root variant="inset" className={cn("overflow-hidden", className)}>
      <ButtonGroup.Root aria-label="Download controls" className="w-full">
        <div className={downloadActionStyles({ part: "download" })}>
          <img src={iconSrc} width="24" height="24" alt="" className="size-6 shrink-0 object-contain invert" />

          <span className="min-w-0 flex-1" aria-live="polite">
            <span className="block font-semibold">{platform}</span>
            <span className="text-sm text-muted-foreground">{details}</span>
          </span>

          <ButtonLink href={href} aria-label={`Download for ${packageName}`}>
            <Download className="shrink-0" aria-hidden="true" /> Download
          </ButtonLink>
        </div>

        <ButtonGroup.Separator aria-hidden="true" />

        <DropdownMenu.Root modal={false}>
          <DropdownMenu.Trigger className={downloadActionStyles({ part: "picker" })} aria-label="Choose download package">
            <ChevronDown size={18} aria-hidden="true" />
          </DropdownMenu.Trigger>

          <DropdownMenu.Content align="end" sideOffset={8}>
            <DropdownMenu.RadioGroup value={fileSuffix} onValueChange={onPackageChange}>
              {packages.map(option => (
                <DropdownMenu.RadioItem key={option.fileSuffix} value={option.fileSuffix} closeOnClick>
                  <div className="grow">
                    <span className="block font-medium">{option.platform}</span>
                    <span className="block text-xs text-muted-foreground">{option.details}</span>
                  </div>
                </DropdownMenu.RadioItem>
              ))}
            </DropdownMenu.RadioGroup>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </ButtonGroup.Root>

      <DownloadChecksum key={fileSuffix} packageName={packageName} sha256={sha256} />
    </Card.Root>
  );
}
