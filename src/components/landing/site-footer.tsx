import { Download, Scale, Workflow } from "lucide-react";
import { docs } from "@/lib/site";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-layout">
        <Wordmark />
        <p>An open-source project in active development.</p>
        <nav aria-label="Project resources" className="flex flex-wrap gap-x-5 gap-y-3">
          <a href={`${docs}/roadmap.md`}><Workflow size={16} aria-hidden="true" /> Roadmap</a>
          <a href="#downloads"><Download size={16} aria-hidden="true" /> Downloads</a>
          <a href="#license"><Scale size={16} aria-hidden="true" /> License</a>
        </nav>
      </div>
    </footer>
  );
}
