import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { ChevronDown, Download } from "lucide-react";
import { useMemo } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Carousel } from "@/components/ui/carousel";
import { getDownloadUrl, releaseDownloads, type DownloadPlatform } from "@/lib/downloads";
import { base } from "@/lib/site";

const appViews = [
  {
    name: "Timeline",
    file: "timeline-playback",
    alt: "SoundDesk Native Preview timeline with six tracks and the Drive and Filter effects open for Bass",
  },
  {
    name: "Beat editor",
    file: "beat-editor",
    alt: "SoundDesk Native Preview Beat Editor showing four drum subtracks and their step patterns",
  },
  {
    name: "MIDI editor",
    file: "midi-editor",
    alt: "SoundDesk Native Preview MIDI Editor showing piano-roll notes and their velocities",
  },
  {
    name: "Instrument",
    file: "instrument",
    alt: "SoundDesk Native Preview Instrument view showing the controls for a synth layer",
  },
  {
    name: "Mixer",
    file: "mixer",
    alt: "SoundDesk Native Preview Mixer showing six track strips, the Master strip, and the Effects catalog",
  },
];

function AppPreview() {
  const plugins = useMemo(() => [WheelGesturesPlugin({ wheelDraggingClass: "" })], []);

  return (
    <Carousel.Root
      aria-label="SoundDesk screenshots"
      opts={{ breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } } }}
      plugins={plugins}
    >
      <Carousel.Content className="screenshot-panel" aria-live="polite">
        {appViews.map(({ name, file, alt }, index) => (
          <Carousel.Item key={name} index={index} aria-label={name}>
            <img
              src={`${base}images/${file}.webp`}
              alt={alt}
              width={1440}
              height={900}
              draggable={false}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </Carousel.Item>
        ))}
      </Carousel.Content>
      <Carousel.Previous variant="ghost" className="absolute start-2 top-1/2 -translate-y-1/2 bg-background/90 shadow-lg backdrop-blur-sm hover:bg-background sm:start-4" />
      <Carousel.Next variant="ghost" className="absolute end-2 top-1/2 -translate-y-1/2 bg-background/90 shadow-lg backdrop-blur-sm hover:bg-background sm:end-4" />
    </Carousel.Root>
  );
}

export function HeroSection({ platform }: { platform?: DownloadPlatform }) {
  const download = platform ? releaseDownloads[platform] : undefined;

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <h1 id="hero-heading">Make music.<br /><span>Shape your sound.</span></h1>

          <div className="hero-description flex flex-col gap-2">
            SoundDesk is a powerful digital audio workstation for recording, arranging and mixing audio.
            Use it to produce your music and podcasts, or for quick edits. You decide.
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {download ? (
              <ButtonLink href={getDownloadUrl(download.packages[0].fileName)}>
                <img src={`${base}images/platforms/${download.icon}.svg`} alt="" width={16} height={16} className="size-4 shrink-0 object-contain" />
                Download for {download.platform}
              </ButtonLink>
            ) : (
              <ButtonLink href="#downloads">
                <Download aria-hidden="true" /> Downloads
              </ButtonLink>
            )}

            <ButtonLink variant="ghost" href="#features">
              <ChevronDown aria-hidden="true" /> See features
            </ButtonLink>
          </div>

          <p className="pt-3 text-xs text-muted-foreground">
            Available for macOS, Windows and Linux ·{" "}
            <a href="#downloads" className="whitespace-nowrap underline underline-offset-4 hover:text-foreground">All downloads</a>
          </p>
        </div>

        <AppPreview />
      </div>
    </section>
  );
}
