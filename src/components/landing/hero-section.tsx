import { AudioLines, ChevronDown, Download, Drum, Layers, Piano, SlidersHorizontal } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { base } from "@/lib/site";

const appViews = [
  {
    name: "Timeline",
    file: "timeline-playback",
    icon: AudioLines,
    alt: "SoundDesk timeline playing beat, audio and MIDI clips above the Effects Lane",
  },
  {
    name: "Beat editor",
    file: "beat-editor",
    icon: Drum,
    alt: "SoundDesk Beat editor with five drum subtracks and their step patterns",
  },
  {
    name: "MIDI editor",
    file: "midi-editor",
    icon: Piano,
    alt: "SoundDesk MIDI editor showing the pad track’s notes in the piano roll below the timeline",
  },
  {
    name: "Instrument",
    file: "instrument",
    icon: Layers,
    alt: "SoundDesk Instrument view with controls for three layers above the Effects Lane",
  },
  {
    name: "Mixer",
    file: "mixer",
    icon: SlidersHorizontal,
    alt: "SoundDesk Mixer during playback with expanded drum subtracks, active meters and the Master strip",
  },
];

function AppPreview() {
  return (
    <div className="app-preview min-w-0">
      <Tabs.Root defaultValue="Timeline">
        <Tabs.Bar>
          <Tabs.List aria-label="sounddesk screenshots" activateOnFocus>
            {appViews.map(({ name, icon: Icon }) => (
              <Tabs.Trigger key={name} value={name} className="whitespace-nowrap sm:px-3">
                <Icon size={15} aria-hidden="true" />
                {name}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Bar>
        {appViews.map(({ name, file, alt }, index) => (
          <Tabs.Content key={name} value={name} className="screenshot-panel">
            <img
              src={`${base}images/${file}.webp`}
              alt={alt}
              width={3680}
              height={2244}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <h1 id="hero-heading">Make music.<br /><span>Shape your sound.</span></h1>

          <span className="hero-description flex flex-col gap-2">
            <p>
              SoundDesk is a powerful digital audio workstation for recording, arranging and mixing audio.
            </p>
            <p>Use it to produce your music and podcasts, or for quick edits. You decide.</p>
          </span>

          <div className="mt-8 flex flex-wrap gap-2">
            <ButtonLink href="#downloads">
              <Download aria-hidden="true" /> Downloads
            </ButtonLink>

            <ButtonLink variant="ghost" href="#features">
              <ChevronDown aria-hidden="true" /> See features
            </ButtonLink>
          </div>

          <p className="text-muted-foreground pt-3">
            <span className="text-xs"> Available for macOS, Windows and Linux.</span>
          </p>
        </div>

        <AppPreview />
      </div>
    </section>
  );
}
