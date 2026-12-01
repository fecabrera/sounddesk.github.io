import { createRoot } from "react-dom/client";
import {
  AudioLines, BookOpen, CodeXml, Download, Drum, GitFork, Piano, Scale,
  SlidersHorizontal, Terminal, Workflow,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import "./index.css";

const repository = "https://github.com/fecabrera/daw";
const docs = `${repository}/blob/main/docs`;
const base = import.meta.env.BASE_URL;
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
    name: "Mixer",
    file: "mixer",
    icon: SlidersHorizontal,
    alt: "sounddesk mixer with channel strips, the master bus and two compressors",
  },
];

const features = [
  {
    title: "Arrange & edit",
    description: "Record audio and MIDI, edit clips on the timeline, and build drum patterns in the step sequencer.",
    icon: AudioLines,
  },
  {
    title: "Design your sound",
    description: "Build layered instruments with oscillators, samples or grains. Shape them with envelopes, LFOs and macros.",
    icon: Piano,
  },
  {
    title: "Mix & route",
    description: "Mix with group buses, sends and returns. Use built-in effects or bring your VST3 and CLAP plugins.",
    icon: SlidersHorizontal,
  },
];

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
      <Tabs defaultValue="Timeline">
        <div className="preview-bar">
          <TabsList aria-label="sounddesk screenshots" activateOnFocus>
            {appViews.map(({ name, icon: Icon }) => (
              <TabsTrigger key={name} value={name} className="px-2.5 sm:px-3">
                <Icon size={15} aria-hidden="true" />
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {appViews.map(({ name, file, alt }, index) => (
          <TabsContent key={name} value={name} className="screenshot-panel">
            <img
              src={`${base}images/${file}.webp`}
              alt={alt}
              width="1724"
              height="1008"
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell flex min-h-[72px] items-center justify-between gap-4">
          <Wordmark />
          <nav aria-label="Main navigation" className="hidden items-center gap-4 sm:flex lg:gap-8">
            <a href="#features">Features</a>
            <a href="#downloads">Downloads</a>
            <a href="#cli">Command line</a>
            <a href={`${docs}/README.md`}>Docs</a>
          </nav>
          <ButtonLink variant="outline" href={repository}>
            <GitFork aria-hidden="true" /> GitHub
          </ButtonLink>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="shell hero-layout">
            <div className="hero-copy">
              <h1 id="hero-heading">Make music.<br /><span>Shape sound.</span></h1>
              <p className="hero-description">
                SoundDesk is an open-source digital audio workstation for recording, arranging and mixing music.
                Built in Rust for macOS, Windows and Linux.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#downloads">
                  <Download aria-hidden="true" /> Downloads
                </ButtonLink>
                <ButtonLink variant="outline" href={repository}>
                  <GitFork aria-hidden="true" /> View source
                </ButtonLink>
                <ButtonLink variant="outline" href={`${docs}/README.md`}>
                  <BookOpen aria-hidden="true" /> Read the guide
                </ButtonLink>
              </div>
            </div>
            <AppPreview />
          </div>
        </section>

        <section id="features" className="features shell" aria-labelledby="features-heading">
          <h2 id="features-heading">Inside SoundDesk</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {features.map(({ title, description, icon: Icon }) => (
              <article key={title} className="feature-card">
                <div className="feature-icon"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="downloads" className="shell section-spacing" aria-labelledby="downloads-heading">
          <div className="section-card">
            <div className="feature-icon"><Download size={22} strokeWidth={1.6} aria-hidden="true" /></div>
            <h2 id="downloads-heading" className="mt-5">Downloads</h2>
            <p className="mt-3 text-muted-foreground">
              Desktop downloads for macOS, Windows and Linux are coming soon.
            </p>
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

        <section id="license" className="shell pb-12 sm:pb-16" aria-labelledby="license-heading">
          <div className="rounded-xl border border-border bg-[#171916] p-6 sm:p-8">
            <div className="feature-icon"><Scale size={22} strokeWidth={1.6} aria-hidden="true" /></div>
            <h2 id="license-heading" className="mt-4">License</h2>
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
