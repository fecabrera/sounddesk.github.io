import { base } from "@/lib/site";

export function Wordmark() {
  return (
    <a className="wordmark inline-flex items-center gap-2.5" href="#top" aria-label="sounddesk home">
      <img src={`${base}sounddesk.svg`} width="34" height="34" alt="" />
      <span>sounddesk</span>
    </a>
  );
}
