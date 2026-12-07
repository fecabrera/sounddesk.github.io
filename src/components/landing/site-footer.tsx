import { docs } from "@/lib/site";
import { Wordmark } from "./wordmark";
import {ExternalLink} from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-layout">
        <Wordmark />
        <nav aria-label="Project resources" className="flex flex-wrap gap-x-5 gap-y-3">
          <a
            href={`${docs}/roadmap.md`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Roadmap (opens in a new tab)"
          >
            Roadmap <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a href="#downloads">Downloads</a>
          <a href="#license">License</a>
        </nav>
      </div>
    </footer>
  );
}
