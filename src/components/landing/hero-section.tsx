import { AudioLines, BookOpen, Download, Drum, Layers, Piano, SlidersHorizontal } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { base, docs } from "@/lib/site";

const appViews = [
  {
    name: "Timeline",
    file: "timeline-playback",
    icon: AudioLines,
    alt: "sounddesk timeline playing a session with audio, beat and MIDI clips, above the track effects",
  },
  {
    name: "Beat editor",
    file: "beat-editor",
    icon: Drum,
    alt: "sounddesk beat editor with separate kick, snare and hi-hat patterns",
  },
  {
    name: "MIDI editor",
    file: "midi-editor",
    icon: Piano,
    alt: "sounddesk MIDI editor showing a D minor piano roll beneath the timeline",
  },
  {
    name: "Instrument",
    file: "instrument",
    icon: Layers,
    alt: "SoundDesk Instrument view showing three oscillators, an amplitude envelope and an effects chain",
  },
  {
    name: "Mixer",
    file: "mixer",
    icon: SlidersHorizontal,
    alt: "sounddesk mixer with channel strips, the master bus, reverb and a transient shaper",
  },
];

function AppPreview() {
  return (
    <div className="app-preview min-w-0">
      <Tabs.Root defaultValue="Timeline">
        <Tabs.Bar>
          <Tabs.List aria-label="sounddesk screenshots" activateOnFocus>
            {appViews.map(({ name, icon: Icon }) => (
              <Tabs.Trigger key={name} value={name} className="px-2.5 whitespace-nowrap sm:px-3">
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
              width="1728"
              height="1010"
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
          <p className="hero-description">
            SoundDesk is an open-source digital audio workstation for recording, arranging and mixing music.
            Built in Rust for macOS, Windows and Linux.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#downloads">
              <Download aria-hidden="true" /> Downloads
            </ButtonLink>
            <ButtonLink variant="outline" href={`${docs}/README.md`}>
              <BookOpen aria-hidden="true" /> Read the guide
            </ButtonLink>
          </div>
        </div>
        <AppPreview />
      </div>
    </section>
  );
}
