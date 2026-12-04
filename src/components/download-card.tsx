import { cva } from "class-variance-authority";
import { Check, Copy, Download } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { InputGroup } from "@/components/ui/input-group";
import { Tooltip } from "@/components/ui/tooltip";

const downloadCardStyles = cva("flex min-w-0 flex-col rounded-lg border border-border bg-background/35");
const downloadLinkStyles = cva(
  "flex flex-1 items-center gap-4 rounded-t-lg p-4 transition-colors hover:bg-primary/8",
);
const checksumStyles = cva("flex flex-col gap-2 border-t border-border px-4 py-3 text-xs text-muted-foreground");

type DownloadCardProps = {
  platform: string;
  details: string;
  iconSrc: string;
  href: string;
  sha256: string;
};

function DownloadChecksum({ platform, sha256 }: Pick<DownloadCardProps, "platform" | "sha256">) {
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
        <span className="sr-only">{platform} </span>SHA-256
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
            aria-label={`Copy ${platform} SHA-256 checksum`}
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

export function DownloadCard({ platform, details, iconSrc, href, sha256 }: DownloadCardProps) {
  return (
    <li className={downloadCardStyles()}>
      <a className={downloadLinkStyles()} href={href}>
        <img src={iconSrc} width="24" height="24" alt="" className="size-6 shrink-0 object-contain invert" />
        <span className="flex-1">
          <span className="block font-semibold">{platform}</span>
          <span className="block text-sm text-muted-foreground">{details}</span>
        </span>
        <Download size={20} className="shrink-0 text-primary" aria-hidden="true" />
      </a>
      <DownloadChecksum platform={platform} sha256={sha256} />
    </li>
  );
}
