import { AudioLines, AudioWaveform, Piano, SlidersHorizontal } from "lucide-react";
import type { Ref } from "react";
import { IconBadge } from "@/components/ui/icon-badge";
import { Card } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";

const features = [
  {
    id: "feature-arrange",
    title: "Arrange & edit",
    description: "Record audio and MIDI, edit clips on the timeline, and build drum patterns in the step sequencer.",
    icon: AudioLines,
  },
  {
    id: "feature-design",
    title: "Design your sound",
    description: "Build layered instruments with oscillators, samples or grains. Shape them with envelopes, LFOs and macros.",
    catalog: { id: "components-catalog", label: "Browse the Components Catalog" },
    icon: Piano,
  },
  {
    id: "feature-effects",
    title: "Effects",
    description: "Shape your sound with built-in effects like reverb and compression, or bring the VST3 and CLAP plugins you already own*.",
    note: "* VST3 and CLAP plugin support still needs more testing. Compatibility may vary by plugin.",
    catalog: { id: "effects-catalog", label: "Browse the Effects Catalog" },
    icon: AudioWaveform,
  },
  {
    id: "feature-mix",
    title: "Mix & route",
    description: "Balance track levels and panning, and route audio through group buses, sends and returns.",
    icon: SlidersHorizontal,
  },
];

type FeaturesSectionProps = {
  featureHeaderRef: Ref<HTMLDivElement>;
  activeFeatureId: string | undefined;
  isFeatureHeaderStuck: boolean;
};

export function FeaturesSection({ featureHeaderRef, activeFeatureId, isFeatureHeaderStuck }: FeaturesSectionProps) {
  return (
    <section id="features" className="features shell section-spacing" aria-labelledby="features-heading">
      <h2 id="features-heading">Inside SoundDesk</h2>
      <Card.Root variant="flush" className="feature-tabs mt-6">
        <div
          ref={featureHeaderRef}
          data-stuck={isFeatureHeaderStuck ? "" : undefined}
          className="feature-tab-header border-b border-border"
        >
          <Tabs.Bar as="nav" aria-labelledby="features-heading">
            {features.map(({ id, title, icon: Icon }) => (
              <Tabs.Link
                key={id}
                href={`#${id}`}
                aria-current={activeFeatureId === id ? "location" : undefined}
                className="whitespace-nowrap sm:px-3"
              >
                <Icon size={15} aria-hidden="true" />
                {title}
              </Tabs.Link>
            ))}
          </Tabs.Bar>
        </div>

        <div className="feature-panel divide-y divide-border">
          {features.map(({ id, title, description, note, catalog, icon: Icon }) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`}>
              <IconBadge icon={Icon} size="large" />
              <div className="min-w-0">
                <h3 id={`${id}-heading`} className="text-[1.32rem] font-bold tracking-tight text-foreground">{title}</h3>
                <p className="mt-1">{description}</p>
                {note && <p className="mt-1 text-xs opacity-70">{note}</p>}
                {catalog && (
                  <a className="mt-2 inline-block text-sm font-medium text-primary underline underline-offset-4" href={`#${catalog.id}`}>
                    {catalog.label}
                  </a>
                )}
              </div>
            </section>
          ))}
        </div>
      </Card.Root>
    </section>
  );
}
