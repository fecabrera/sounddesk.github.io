import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AudioLines, AudioWaveform, BookOpen, Check, CodeXml, Copy, Download, Drum, ExternalLink, Layers, Piano, Scale,
  SlidersHorizontal, Terminal, Workflow,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { InputGroup } from "@/components/ui/input-group";
import { Tabs } from "@/components/ui/tabs";
import { Tooltip } from "@/components/ui/tooltip";
import "./index.css";

const repository = "https://github.com/fecabrera/daw";
const docs = `${repository}/blob/main/docs`;
const releaseTag = "v0.1.0";
const releaseUrl = `${repository}/releases/tag/${releaseTag}`;
const releaseDownloads = [
  {
    platform: "macOS",
    icon: "apple",
    details: "Apple silicon · DMG",
    fileSuffix: "macos-arm64.dmg",
    sha256: "69519441b354f1ccec7258a83ebbea5d488a4b5fcbe121f5ee09ef9b778f4ed6",
  },
  {
    platform: "Windows",
    icon: "windows",
    details: "x64 · ZIP",
    fileSuffix: "windows-x86_64.zip",
    sha256: "c7d658c2b04b37d3b3a7d5ac96806359cc13685aeaaf96856ee71dcfb4189d6e",
  },
  {
    platform: "Linux",
    icon: "linux",
    details: "x64 · Tarball",
    fileSuffix: "linux-x86_64.tar.gz",
    sha256: "e93b72065a572e674cd99e3ac2b208969aa4b2144355c62fc40f7e234df5a44b",
  },
];
const base = import.meta.env.BASE_URL;
const siteSections = [
  { id: "features", label: "Features" },
  { id: "downloads", label: "Downloads" },
  { id: "cli", label: "CLI" },
  { id: "license", label: "License" },
];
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
    icon: Piano,
  },
  {
    id: "feature-effects",
    title: "Effects",
    description: "Shape your sound with built-in effects like reverb and compression, or use VST3 and CLAP plugins*.",
    note: "* VST3 and CLAP plugin support still needs more testing. Compatibility may vary by plugin.",
    icon: AudioWaveform,
  },
  {
    id: "feature-mix",
    title: "Mix & route",
    description: "Balance track levels and panning, and route audio through group buses, sends and returns.",
    icon: SlidersHorizontal,
  },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656" />
    </svg>
  );
}

function Wordmark() {
  return (
    <a className="wordmark inline-flex items-center gap-2.5" href="#top" aria-label="sounddesk home">
      <img src={`${base}sounddesk.svg`} width="34" height="34" alt="" />
      <span>sounddesk</span>
    </a>
  );
}

function AppPreview() {
  return (
    <div className="app-preview min-w-0">
      <Tabs.Root defaultValue="Timeline">
        <div className="preview-bar">
          <Tabs.List aria-label="sounddesk screenshots" activateOnFocus className="flex-wrap">
            {appViews.map(({ name, icon: Icon }) => (
              <Tabs.Trigger key={name} value={name} className="px-2.5 whitespace-nowrap sm:px-3">
                <Icon size={15} aria-hidden="true" />
                {name}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </div>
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

function DownloadChecksum({ platform, sha256 }: { platform: string; sha256: string }) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const copyResetTimer = useRef<number>(undefined);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => () => window.clearTimeout(copyResetTimer.current), []);

  async function copyChecksum() {
    try {
      await navigator.clipboard.writeText(sha256);
      window.clearTimeout(copyResetTimer.current);
      setCopyStatus("copied");
      copyResetTimer.current = window.setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      window.clearTimeout(copyResetTimer.current);
      inputRef.current?.focus();
      inputRef.current?.select();
      setCopyStatus("failed");
    }
  }

  return (
    <div className="border-t border-border px-4 py-3 flex flex-col gap-2 text-xs text-muted-foreground">
      <label htmlFor={inputId} className="font-medium">
        <span className="sr-only">{platform} </span>SHA-256
      </label>
      <InputGroup.Root className="mt-1">
        <InputGroup.Input
          ref={inputRef}
          id={inputId}
          value={sha256}
          readOnly
          spellCheck={false}
          className="font-mono"
        />
        <InputGroup.Button
          onClick={copyChecksum}
          aria-label={`Copy ${platform} SHA-256 checksum`}
          title={copyStatus === "copied" ? undefined : "Copy checksum"}
          className="relative w-10"
        >
          <Copy size={16} aria-hidden="true" />
          {copyStatus === "copied" && (
            <Tooltip aria-hidden="true">
              <Check size={14} className="shrink-0" aria-hidden="true" />
              Copied
            </Tooltip>
          )}
        </InputGroup.Button>
      </InputGroup.Root>
      <p role="status" className={copyStatus === "failed" ? "mt-2" : "sr-only"}>
        {copyStatus === "copied" && "Checksum copied."}
        {copyStatus === "failed" && "Copy the selected checksum manually."}
      </p>
    </div>
  );
}

function App() {
  const siteHeaderRef = useRef<HTMLElement>(null);
  const featureHeaderRef = useRef<HTMLDivElement>(null);
  const [activeSiteSectionId, setActiveSiteSectionId] = useState<string>();
  const [activeFeatureId, setActiveFeatureId] = useState(features[0].id);
  const [isFeatureHeaderStuck, setIsFeatureHeaderStuck] = useState(false);

  useLayoutEffect(() => {
    const siteHeader = siteHeaderRef.current;
    const header = featureHeaderRef.current;
    const card = header?.parentElement;
    if (!siteHeader || !header || !card) return;

    const mainSections = siteSections.map(({ id }) => document.getElementById(id)).filter(section => section !== null);
    const featureSections = card.querySelectorAll(".feature-panel > section");
    const updateScroll = () => {
      const siteHeaderBottom = siteHeader.getBoundingClientRect().bottom + 1;
      const activeSection = mainSections.find(section => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= siteHeaderBottom && bounds.bottom > siteHeaderBottom;
      });
      const lastSection = mainSections.at(-1);
      const lastSectionTop = lastSection?.getBoundingClientRect().top ?? Infinity;
      const atPageEnd = window.scrollY > 0
        && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const lastSectionIsBelowHeader = lastSectionTop > siteHeaderBottom && lastSectionTop < window.innerHeight;
      setActiveSiteSectionId(atPageEnd && lastSectionIsBelowHeader ? lastSection?.id : activeSection?.id);

      const headerBounds = header.getBoundingClientRect();
      const naturalHeaderTop = card.getBoundingClientRect().top + card.clientTop;
      let activeId = features[0].id;

      for (const section of featureSections) {
        if (section.getBoundingClientRect().top > headerBounds.bottom + 1) break;
        activeId = section.id;
      }

      setActiveFeatureId(activeId);
      setIsFeatureHeaderStuck(headerBounds.top > naturalHeaderTop + 0.5);
    };

    const updateFeatureLayout = () => {
      card.style.setProperty("--feature-header-height", `${header.offsetHeight}px`);
      updateScroll();
    };

    updateFeatureLayout();
    const observer = new ResizeObserver(updateFeatureLayout);
    observer.observe(siteHeader);
    observer.observe(header);
    observer.observe(card);
    for (const section of mainSections) observer.observe(section);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header ref={siteHeaderRef} className="site-header">
        <div className="shell flex items-center justify-between gap-4">
          <Wordmark />
          <nav aria-label="Main navigation" className="hidden items-center gap-1 sm:flex lg:gap-3">
            {siteSections.map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={activeSiteSectionId === id ? "location" : undefined}>
                {label}
              </a>
            ))}
            <a
              className="inline-flex items-center gap-1"
              href={`${docs}/README.md`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Docs (opens in a new tab)"
            >
              Docs <ExternalLink size={14} aria-hidden="true" />
            </a>
          </nav>
          <ButtonLink
            variant="ghost"
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
            className="size-11 px-0 [&_svg]:size-5"
          >
            <GitHubIcon />
          </ButtonLink>
        </div>
      </header>

      <main id="main">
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

        <section id="features" className="features shell section-spacing" aria-labelledby="features-heading">
          <h2 id="features-heading">Inside SoundDesk</h2>
          <div className="feature-tabs mt-6">
            <div
              ref={featureHeaderRef}
              data-stuck={isFeatureHeaderStuck ? "" : undefined}
              className="feature-tab-header border-b border-border"
            >
              <nav aria-labelledby="features-heading" className="preview-bar flex flex-wrap items-center gap-1">
                {features.map(({ id, title, icon: Icon }) => (
                  <Tabs.Link
                    key={id}
                    href={`#${id}`}
                    aria-current={activeFeatureId === id ? "location" : undefined}
                    className="px-2.5 whitespace-nowrap sm:px-3"
                  >
                    <Icon size={15} aria-hidden="true" />
                    {title}
                  </Tabs.Link>
                ))}
              </nav>
            </div>
            <div className="feature-panel divide-y divide-border">
              {features.map(({ id, title, description, note, icon: Icon }) => (
                <section key={id} id={id} aria-labelledby={`${id}-heading`}>
                  <div className="feature-icon shrink-0"><Icon size={24} strokeWidth={1.6} aria-hidden="true" /></div>
                  <div className="min-w-0">
                    <h3 id={`${id}-heading`} className="text-[1.32rem] font-bold tracking-tight text-foreground">{title}</h3>
                    <p className="mt-3">{description}</p>
                    {note && <p className="mt-3 text-xs opacity-70">{note}</p>}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section id="downloads" className="shell section-spacing" aria-labelledby="downloads-heading">
          <div className="section-card">
            <div className="feature-icon"><Download size={22} strokeWidth={1.6} aria-hidden="true" /></div>
            <h2 id="downloads-heading" className="mt-5">Downloads <span className="text-primary">{releaseTag}</span></h2>
            <ul role="list" className="mt-6 grid gap-3 md:grid-cols-3">
              {releaseDownloads.map(({ platform, icon, details, fileSuffix, sha256 }) => (
                <li key={platform} className="flex min-w-0 flex-col rounded-lg border border-border bg-background/35">
                  <a
                    className="flex flex-1 items-center gap-4 rounded-t-lg p-4 transition-colors hover:bg-primary/8"
                    href={`${repository}/releases/download/${releaseTag}/SoundDesk-${releaseTag}-${fileSuffix}`}
                  >
                    <img
                      src={`${base}images/platforms/${icon}.svg`}
                      width="24"
                      height="24"
                      alt=""
                      className="size-6 shrink-0 object-contain invert"
                    />
                    <span className="flex-1 gap-1">
                      <span className="block font-semibold">{platform}</span>
                      <span className="block text-sm text-muted-foreground">{details}</span>
                    </span>
                    <Download size={20} className="shrink-0 text-primary" aria-hidden="true" />
                  </a>
                  <DownloadChecksum platform={platform} sha256={sha256} />
                </li>
              ))}
            </ul>
            <a className="mt-5 inline-block text-sm text-primary underline underline-offset-4" href={releaseUrl}>
              Release details on GitHub
            </a>
          </div>
        </section>

        <section id="cli" className="shell section-spacing" aria-labelledby="cli-heading">
          <div className="section-card cli-card">
            <div>
              <div className="feature-icon"><Terminal size={22} strokeWidth={1.6} aria-hidden="true" /></div>
              <h2 id="cli-heading" className="mt-5">Render from the terminal</h2>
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
          </div>
        </section>

        <section id="license" className="shell section-spacing" aria-labelledby="license-heading">
          <div className="section-card">
            <div className="feature-icon"><Scale size={22} strokeWidth={1.6} aria-hidden="true" /></div>
            <h2 id="license-heading" className="mt-5">License</h2>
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
          </div>
        </section>
      </main>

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
    </div>
  );
}

const root = document.getElementById("root");
if (!root) {
  throw new Error("Missing sounddesk root element");
}

createRoot(root).render(<App />);
