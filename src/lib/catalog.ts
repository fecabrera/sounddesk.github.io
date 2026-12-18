import {
  Activity, ArrowDownToLine, ArrowLeftRight, ArrowUpDown, AudioLines, AudioWaveform,
  ChartLine, ChartNoAxesCombined, ChevronsUpDown, CircleGauge, Cloud, Disc3,
  Filter, Flame, Gauge, Grid2X2, Grip, Layers,
  MoveHorizontal, Radio, Repeat2, Signal, SlidersVertical, Sparkles,
  Spline, Timer, TrendingUp, Volume2, WandSparkles, Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type CatalogGroup = {
  name: string;
  badgeClassName: string;
  entries: readonly {
    id: string;
    name: string;
    icon: LucideIcon;
    description: string;
    capabilities: readonly string[];
  }[];
};

export const effectCatalog = [
  {
    badgeClassName: "bg-sky-300 text-sky-950",
    name: "EQ",
    entries: [
      {
        id: "equalizer",
        icon: SlidersVertical,
        name: "3-band EQ",
        description: "Balance broad low, mid, and high frequency ranges.",
        capabilities: ["Adjust shelf frequencies, gain, and Q, or cut an entire range.", "Edit the response curve while viewing the live output spectrum."],
      },
      {
        id: "multiband-equalizer",
        icon: ChartLine,
        name: "Multiband EQ",
        description: "Make targeted tonal corrections with a configurable set of bands.",
        capabilities: ["Add bell, shelf, or pass filters and adjust them on the response graph.", "Solo bands and monitor the combined curve and live output spectrum."],
      },
    ],
  },
  {
    badgeClassName: "bg-teal-300 text-teal-950",
    name: "Filters",
    entries: [
      {
        id: "filter",
        icon: Filter,
        name: "Filter",
        description: "Remove unwanted frequencies or emphasize a resonant cutoff.",
        capabilities: ["Choose low-pass, high-pass, band-pass, or notch.", "Adjust cutoff, resonance, output level, and dry/wet mix."],
      },
      {
        id: "auto-filter",
        icon: AudioWaveform,
        name: "Auto-filter",
        description: "Sweep a resonant stereo filter for repeating tonal movement.",
        capabilities: ["Choose one of four filter shapes and five LFO waveforms.", "Run at a fixed rate or sync to tempo, with adjustable depth and stereo phase."],
      },
      {
        id: "chorus",
        icon: Repeat2,
        name: "Chorus",
        description: "Thicken a sound with moving, detuned copies.",
        capabilities: ["Adjust delay, depth, feedback, and up to four voices per channel.", "Set a fixed or tempo-synced rate and adjust stereo phase and width."],
      },
    ],
  },
  {
    badgeClassName: "bg-amber-300 text-amber-950",
    name: "Dynamics",
    entries: [
      {
        id: "compressor",
        icon: ArrowDownToLine,
        name: "Compressor",
        description: "Reduce loud passages and control the dynamics of the full signal.",
        capabilities: ["Set threshold, ratio, knee, and curve with peak or RMS detection.", "Adjust attack and release, blend in the dry signal, and monitor gain reduction."],
      },
      {
        id: "ott",
        icon: ArrowUpDown,
        name: "OTT",
        description: "Lift quiet details and tame peaks across three frequency bands.",
        capabilities: ["Apply upward and downward compression with adjustable crossover points.", "Set compression depth, gain, attack, and release for each band."],
      },
      {
        id: "limiter",
        icon: Gauge,
        name: "Limiter",
        description: "Control peaks against an adjustable output ceiling.",
        capabilities: ["Choose sample-peak or true-peak detection and set lookahead and release.", "Use linked stereo or mid/side limiting and monitor gain reduction."],
      },
      {
        id: "multiband-compressor",
        icon: ChartNoAxesCombined,
        name: "Multiband Compressor",
        description: "Compress frequency ranges independently.",
        capabilities: ["Adjust crossovers and band thresholds on the spectrum display.", "Set each band’s compression, monitor gain reduction, and solo bands for audition."],
      },
      {
        id: "transient-shaper",
        icon: Activity,
        name: "Transient Shaper",
        description: "Reshape the punch and decay of drums, plucks, and other short sounds.",
        capabilities: ["Boost or cut attack and sustain, or attenuate just after a hit with Pump.", "Adjust detector speed, preview the gain shape, and choose optional clipping."],
      },
      {
        id: "expander",
        icon: ChevronsUpDown,
        name: "Expander",
        description: "Turn down quiet passages between wanted sounds.",
        capabilities: ["Set the below-threshold response with ratio, knee, and curve controls.", "Choose peak or RMS detection and watch the input history and gain reduction."],
      },
    ],
  },
  {
    badgeClassName: "bg-orange-300 text-orange-950",
    name: "Distortion",
    entries: [
      {
        id: "drive",
        icon: Zap,
        name: "Drive",
        description: "Add distortion with soft, hard, or tube clipping.",
        capabilities: ["Shape the signal before clipping with Drive Tone and a switchable Color stage.", "Set input and output gain independently and blend dry and clipped signals."],
      },
      {
        id: "bitcrusher",
        icon: Grid2X2,
        name: "Bitcrusher",
        description: "Create stepped textures and metallic aliasing with digital distortion.",
        capabilities: ["Reduce resolution from 24 bits down to 1 bit and downsample up to 40×.", "Set drive before crushing and blend the result with the original signal."],
      },
      {
        id: "saturator",
        icon: Flame,
        name: "Saturator",
        description: "Add harmonic color and reshape peaks with selectable saturation curves.",
        capabilities: ["Choose from five shapes, including Soft Sine and Bass Shaper.", "Set bipolar drive and add an optional soft, hard, or tube clipping stage."],
      },
      {
        id: "exciter",
        icon: Sparkles,
        name: "Multiband Exciter",
        description: "Add harmonics to selected parts of the frequency spectrum.",
        capabilities: ["Add or reorder bands and choose shelf or full-range shapes.", "Set each band’s clipping mode, drive, blend, and level, and solo it for audition."],
      },
      {
        id: "harmonic-lift",
        icon: TrendingUp,
        name: "Harmonic Lift",
        description: "Reinforce harmonics across six overlapping regions and shape overall dynamics.",
        capabilities: ["Set frequency, gain, and power for each region and optionally use 2× oversampling.", "Apply global drive and linked stereo maximization to the processed signal."],
      },
    ],
  },
  {
    badgeClassName: "bg-violet-300 text-violet-950",
    name: "Imaging",
    entries: [
      {
        id: "direction-mixer",
        icon: MoveHorizontal,
        name: "Direction Mixer",
        description: "Position the stereo image and adjust its width.",
        capabilities: ["Move the image with Direction and narrow or widen it with Spread.", "Decode mid/side recordings to left/right stereo."],
      },
      {
        id: "stereo-spread",
        icon: ArrowLeftRight,
        name: "Stereo Spread",
        description: "Widen mono or stereo audio by distributing frequency bands across the stereo field.",
        capabilities: ["Set the frequency range, intensity at both ends, and number of bands.", "Preserve the original mono sum."],
      },
    ],
  },
  {
    badgeClassName: "bg-blue-300 text-blue-950",
    name: "Reverb",
    entries: [
      {
        id: "plate-reverb",
        icon: Layers,
        name: "Plate Reverb",
        description: "Add a dense stereo tail with a normal or gated decay.",
        capabilities: ["Adjust pre-delay, decay, and color, and filter the reverb input.", "Add optional wet-signal drive and control stereo width and mix."],
      },
      {
        id: "ambient-reverb",
        icon: Cloud,
        name: "Ambient Reverb",
        description: "Create a diffuse stereo space with evolving tails up to 60 seconds.",
        capabilities: ["Shape the buildup with Bloom and add movement with modulation.", "Filter the input and set the wet level, stereo width, and mix."],
      },
      {
        id: "shimmer-reverb",
        icon: WandSparkles,
        name: "Shimmer Reverb",
        description: "Create spacious tails with rising or falling harmonics and vowel color.",
        capabilities: ["Tune two regenerating pitch voices and set their amounts independently.", "Shape the tail with vowel, motion, and damping controls, and sync pre-delay to tempo."],
      },
    ],
  },
  {
    badgeClassName: "bg-slate-300 text-slate-950",
    name: "Analysis",
    entries: [
      {
        id: "loudness",
        icon: Signal,
        name: "Loudness Meter",
        description: "Measure loudness, true peaks, and dynamics anywhere in the effect chain.",
        capabilities: ["Read momentary, short-term, and integrated LUFS, true peak, and loudness range.", "Review up to three minutes of history and hold, resume, or reset measurements."],
      },
    ],
  },
] satisfies readonly CatalogGroup[];

export const componentCatalog = [
  {
    badgeClassName: "bg-emerald-300 text-emerald-950",
    name: "Sources",
    entries: [
      {
        id: "oscillator",
        icon: Waves,
        name: "Oscillator",
        description: "Generate pitched tones and noise in an instrument layer.",
        capabilities: ["Stack independent sources with basic waveforms or white, pink, and brown noise.", "Tune each tonal source and use up to eight unison voices, detune, and glide."],
      },
      {
        id: "sampler",
        icon: Disc3,
        name: "Sampler",
        description: "Play a selected region of an audio file or Timeline clip from MIDI notes.",
        capabilities: ["Trim the region on the waveform and set a root note for pitched playback.", "Use one-shot or gate playback and stretch the region to a time or bar count."],
      },
      {
        id: "granulizer",
        icon: Grip,
        name: "Granulizer",
        description: "Turn a sample region into overlapping grains and play it from MIDI notes.",
        capabilities: ["Set grain size, overlap, and window, and scan forward, backward, or freeze in place.", "Control pitch separately from scan speed and randomize grain position, pitch, and pan."],
      },
      {
        id: "noise",
        icon: Radio,
        name: "Noise",
        description: "Generate white, pink, or brown noise for textures and percussion.",
        capabilities: ["Use Color to darken or brighten the noise and preview its frequency balance.", "Set level and width from mono to independent stereo."],
      },
    ],
  },
  {
    badgeClassName: "bg-fuchsia-300 text-fuchsia-950",
    name: "Modulators",
    entries: [
      {
        id: "envelope",
        icon: Spline,
        name: "Envelope",
        description: "Shape a parameter over the life of a note.",
        capabilities: ["Edit attack, decay, sustain, and release with adjustable stage curves.", "Use time or note-relative timing and choose per-note, retrigger, or legato behavior."],
      },
      {
        id: "lfo",
        icon: AudioLines,
        name: "LFO",
        description: "Modulate parameters with a repeating control signal.",
        capabilities: ["Choose one of five waveforms and use a fixed rate or sync to tempo.", "Set phase, depth, smoothing, polarity, and transport or note-triggered restart."],
      },
      {
        id: "macro",
        icon: CircleGauge,
        name: "Macro",
        description: "Move several instrument parameters together with one named knob.",
        capabilities: ["Assign each destination a signed amount and create independent macros on a layer or the Output bus.", "Modulate a macro with a shared Envelope, LFO, or another Macro."],
      },
    ],
  },
  {
    badgeClassName: "bg-lime-300 text-lime-950",
    name: "Processors",
    entries: [
      {
        id: "amplitude",
        icon: Volume2,
        name: "Amplitude",
        description: "Set the level of each voice before downstream layer effects.",
        capabilities: ["Set the base level from silence to unity.", "Combine signed modulation from Envelopes, LFOs, and Macros for level shaping."],
      },
      {
        id: "amplitude-envelope",
        icon: Timer,
        name: "Amplitude Envelope",
        description: "Shape each note’s volume on a regular MIDI instrument layer.",
        capabilities: ["Edit the ADSR contour with time- or note-relative attack and decay.", "Shape the release after note-off or split the unit into Amplitude and an independent Envelope."],
      },
    ],
  },
] satisfies readonly CatalogGroup[];
