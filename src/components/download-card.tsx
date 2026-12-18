import { cva } from "class-variance-authority";
import { Check, ChevronDown, Copy, Download } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { InputGroup } from "@/components/ui/input-group";
import { Tooltip } from "@/components/ui/tooltip";

const checksumStyles = cva("flex flex-col gap-2 border-t border-border px-4 py-3 text-xs text-muted-foreground");
const fileSizeFormatter = new Intl.NumberFormat(undefined, {
  style: "unit",
  unit: "megabyte",
  maximumFractionDigits: 1,
});

type DownloadPackage = {
  fileSuffix: string;
  details: string;
};

type DownloadCardContentProps = DownloadPackage & {
  platform: string;
  sizeBytes: number;
  iconSrc: string;
  href: string;
  sha256: string;
  picker?: {
    packages: readonly DownloadPackage[];
    onChange: (fileSuffix: string) => void;
  };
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

export function DownloadCardContent({
  fileSuffix, platform, details, sizeBytes, iconSrc, href, sha256, picker,
}: DownloadCardContentProps) {
  const packageName = `${platform} (${details})`;
  const downloadButton = (
    <ButtonLink href={href} aria-label={`Download for ${packageName}`}>
      <Download className="shrink-0" aria-hidden="true" /> Download
    </ButtonLink>
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-3">
          <img src={iconSrc} width="24" height="24" alt="" className="size-6 shrink-0 object-contain invert" />

          <span aria-live={picker ? "polite" : undefined}>
            <span className="block font-semibold">{details}</span>
            <span className="text-sm text-muted-foreground">{fileSizeFormatter.format(sizeBytes / 1_000_000)}</span>
          </span>
        </div>

        {picker ? (
          <ButtonGroup.Root aria-label={`${platform} download controls`}>
            {downloadButton}
            <ButtonGroup.Separator className="bg-primary/65" aria-hidden="true" />

            <DropdownMenu.Root modal={false}>
              <DropdownMenu.Trigger
                render={<Button size="icon" className="data-popup-open:bg-primary/90" />}
                aria-label={`Choose ${platform} download package`}
              >
                <ChevronDown aria-hidden="true" />
              </DropdownMenu.Trigger>

              <DropdownMenu.Content align="end" sideOffset={8}>
                <DropdownMenu.RadioGroup value={fileSuffix} onValueChange={picker.onChange}>
                  {picker.packages.map(option => (
                    <DropdownMenu.RadioItem key={option.fileSuffix} value={option.fileSuffix} closeOnClick>
                      <span className="grow">{option.details}</span>
                    </DropdownMenu.RadioItem>
                  ))}
                </DropdownMenu.RadioGroup>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </ButtonGroup.Root>
        ) : downloadButton}
      </div>

      <DownloadChecksum key={fileSuffix} packageName={packageName} sha256={sha256} />
    </>
  );
}
