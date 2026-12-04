import { CodeXml, Terminal } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/section-card";
import { docs } from "@/lib/site";

export function CliSection() {
  return (
    <section id="cli" className="shell section-spacing" aria-labelledby="cli-heading">
      <SectionCard.Root className="cli-card">
        <div>
          <SectionCard.Header icon={Terminal} id="cli-heading">Render from the terminal</SectionCard.Header>
          <p className="mt-3 text-muted-foreground">
            The command-line interface shares the desktop app’s rendering engine.
            Use it to inspect saved projects and export mixes, ranges or stems.
          </p>
          <ButtonLink className="mt-6" variant="outline" href={`${docs}/cli/README.md`}>
            <CodeXml aria-hidden="true" /> CLI documentation
          </ButtonLink>
        </div>
        <div className="terminal-example">
          <div className="terminal-heading"><Terminal size={16} aria-hidden="true" /> Export a mix</div>
          <p><code><span aria-hidden="true">$ </span>daw-cli --project examples/demo project.export.mix --output mix.wav</code></p>
        </div>
      </SectionCard.Root>
    </section>
  );
}
