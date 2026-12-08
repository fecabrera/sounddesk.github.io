import { CodeXml, Terminal } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { docs } from "@/lib/site";

export function CliSection() {
  return (
    <section id="cli" className="shell section-spacing" aria-labelledby="cli-heading">
      <Card.Root className="cli-card">
        <div>
          <Card.Header>
            <IconBadge icon={Terminal} />
            <Card.Title id="cli-heading">Render from the terminal</Card.Title>
          </Card.Header>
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
      </Card.Root>
    </section>
  );
}
