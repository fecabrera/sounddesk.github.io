import { Scale } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/section-card";
import { repository } from "@/lib/site";

export function LicenseSection() {
  return (
    <section id="license" className="shell section-spacing" aria-labelledby="license-heading">
      <SectionCard.Root>
        <SectionCard.Header icon={Scale} id="license-heading">License</SectionCard.Header>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          The sounddesk desktop app, command-line tool and plugin products use the GNU General
          Public License, version 3 or later (GPL-3.0-or-later).
        </p>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          Some standalone audio tools and libraries use the BSD 2-Clause License.
          Bundled dependencies and assets carry their own terms.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink variant="outline" href={`${repository}/blob/main/LICENSE`}>Read the GPL</ButtonLink>
          <ButtonLink variant="outline" href={`${repository}/blob/main/NOTICE`}>Copyright and notices</ButtonLink>
        </div>
      </SectionCard.Root>
    </section>
  );
}
