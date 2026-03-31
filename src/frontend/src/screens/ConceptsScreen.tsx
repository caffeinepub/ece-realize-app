import { ArrowLeft, ChevronRight, Radio, Waves, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface Topic {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  explanation: string;
  realLife: string;
  formula?: string;
  diagram: React.ReactNode;
}

const LPFDiagram = () => (
  <svg
    viewBox="0 0 240 80"
    className="w-full"
    style={{ maxHeight: 80 }}
    role="img"
    aria-label="Low pass filter RC circuit diagram"
  >
    <text x="8" y="20" fontSize="10" fill="#6B7280">
      Input
    </text>
    <line x1="8" y1="40" x2="50" y2="40" stroke="#2F80ED" strokeWidth="2" />
    <rect
      x="50"
      y="33"
      width="40"
      height="14"
      rx="2"
      fill="none"
      stroke="#2F80ED"
      strokeWidth="2"
    />
    <text x="62" y="43" fontSize="9" fill="#2F80ED">
      R
    </text>
    <line x1="90" y1="40" x2="130" y2="40" stroke="#2F80ED" strokeWidth="2" />
    <line x1="130" y1="28" x2="130" y2="52" stroke="#2F80ED" strokeWidth="2" />
    <line x1="138" y1="28" x2="138" y2="52" stroke="#2F80ED" strokeWidth="2" />
    <line x1="138" y1="40" x2="180" y2="40" stroke="#2F80ED" strokeWidth="2" />
    <text x="126" y="66" fontSize="9" fill="#2F80ED">
      C
    </text>
    <line
      x1="134"
      y1="52"
      x2="134"
      y2="62"
      stroke="#6B7280"
      strokeWidth="1.5"
    />
    <line
      x1="126"
      y1="62"
      x2="142"
      y2="62"
      stroke="#6B7280"
      strokeWidth="1.5"
    />
    <line x1="129" y1="65" x2="139" y2="65" stroke="#6B7280" strokeWidth="1" />
    <text x="188" y="43" fontSize="10" fill="#6B7280">
      Out
    </text>
  </svg>
);

const WaveDiagram = ({
  freq = 1,
  label = "Signal waveform",
}: { freq?: number; label?: string }) => {
  const pts = Array.from({ length: 100 }, (_, i) => {
    const x = (i / 99) * 220 + 10;
    const y = 40 + Math.sin((i / 99) * Math.PI * 2 * freq) * 20;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg
      viewBox="0 0 240 80"
      className="w-full"
      style={{ maxHeight: 80 }}
      role="img"
      aria-label={label}
    >
      <polyline points={pts} fill="none" stroke="#2F80ED" strokeWidth="2" />
      <line
        x1="10"
        y1="40"
        x2="230"
        y2="40"
        stroke="#E5E7EB"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
    </svg>
  );
};

const AmplifierDiagram = () => (
  <svg
    viewBox="0 0 240 80"
    className="w-full"
    style={{ maxHeight: 80 }}
    role="img"
    aria-label="Common emitter amplifier diagram"
  >
    <line x1="10" y1="40" x2="70" y2="40" stroke="#2F80ED" strokeWidth="2" />
    <polygon
      points="70,20 70,60 130,40"
      fill="none"
      stroke="#2F80ED"
      strokeWidth="2"
    />
    <line x1="130" y1="40" x2="190" y2="40" stroke="#2F80ED" strokeWidth="2" />
    <text x="88" y="44" fontSize="10" fill="#2F80ED">
      A
    </text>
    <text x="15" y="36" fontSize="9" fill="#6B7280">
      Vin
    </text>
    <text x="195" y="44" fontSize="9" fill="#6B7280">
      Vout
    </text>
    <text x="75" y="15" fontSize="9" fill="#6B7280">
      Gain = Vout/Vin
    </text>
  </svg>
);

const topics: Topic[] = [
  {
    id: "lpf",
    title: "Low Pass Filter",
    subtitle: "Passes low frequencies, blocks high",
    icon: <Waves size={18} />,
    color: "#2F80ED",
    bg: "#EBF3FE",
    explanation:
      "A Low Pass Filter (LPF) allows signals with frequency lower than the cutoff frequency (fc) to pass through, while attenuating higher frequencies. Built using a resistor and capacitor in series (RC filter).",
    realLife:
      "Used in audio equalizers, speaker crossovers, and noise reduction circuits to smooth out high-frequency interference.",
    formula: "fc = 1 / (2π × R × C)",
    diagram: <LPFDiagram />,
  },
  {
    id: "hpf",
    title: "High Pass Filter",
    subtitle: "Passes high frequencies, blocks low",
    icon: <Waves size={18} />,
    color: "#1FB6C9",
    bg: "#E8F8FA",
    explanation:
      "A High Pass Filter (HPF) passes signals above the cutoff frequency while attenuating lower frequencies. The capacitor is placed in series and the resistor to ground — opposite of LPF.",
    realLife:
      "Used in microphone preamplifiers to remove 50/60 Hz power line hum, and in audio systems to send high frequencies to tweeters.",
    formula: "fc = 1 / (2π × R × C)",
    diagram: (
      <WaveDiagram freq={3} label="High pass filter frequency response" />
    ),
  },
  {
    id: "ce-amp",
    title: "Common Emitter Amplifier",
    subtitle: "Inverts and amplifies voltage",
    icon: <Zap size={18} />,
    color: "#7C3AED",
    bg: "#F3EFFE",
    explanation:
      "The Common Emitter (CE) configuration uses an NPN transistor where the emitter is common to both input and output. It provides high voltage gain but inverts the signal (180° phase shift).",
    realLife:
      "Found in audio amplifiers, RF amplifiers, and as the building block of op-amps. Used in radios and hearing aids.",
    formula: "Av = -Rc / re  (re = 26mV / Ic)",
    diagram: <AmplifierDiagram />,
  },
  {
    id: "am",
    title: "AM Modulation",
    subtitle: "Amplitude varies with message signal",
    icon: <Radio size={18} />,
    color: "#F59E0B",
    bg: "#FEF3CD",
    explanation:
      "Amplitude Modulation (AM) varies the amplitude of a high-frequency carrier wave in proportion to the message signal. The envelope of the carrier follows the audio signal waveform.",
    realLife:
      "Used in AM radio broadcasting (535 kHz–1.7 MHz), aircraft communication, and shortwave radio. Simple to demodulate with a basic envelope detector.",
    formula: "s(t) = Ac[1 + m·cos(2πfmt)]·cos(2πfct)",
    diagram: <WaveDiagram freq={4} label="AM modulated waveform" />,
  },
  {
    id: "fm",
    title: "FM Modulation",
    subtitle: "Frequency varies with message signal",
    icon: <Radio size={18} />,
    color: "#0EA271",
    bg: "#E7F8F2",
    explanation:
      "Frequency Modulation (FM) varies the instantaneous frequency of the carrier in proportion to the message signal amplitude. The amplitude stays constant, giving better noise immunity than AM.",
    realLife:
      "Used in FM radio (88–108 MHz), two-way radios, TV sound broadcast, and Bluetooth. FM provides higher audio quality than AM.",
    formula: "s(t) = Ac·cos(2πfct + 2πkf∫m(τ)dτ)",
    diagram: <WaveDiagram freq={6} label="FM modulated waveform" />,
  },
  {
    id: "rc",
    title: "RC Circuit",
    subtitle: "Time constant τ = RC",
    icon: <Zap size={18} />,
    color: "#E11D48",
    bg: "#FEE2E9",
    explanation:
      "An RC circuit consists of a resistor (R) and capacitor (C) in series. When voltage is applied, the capacitor charges exponentially. The time constant τ = RC determines the charging/discharging rate.",
    realLife:
      "Used in timing circuits (555 timer), camera flashes, touch screens, signal smoothing, and coupling/decoupling in amplifiers.",
    formula: "τ = R × C  |  v(t) = V(1 - e^(-t/τ))",
    diagram: <LPFDiagram />,
  },
];

function TopicDetail({ topic, onBack }: { topic: Topic; onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.2 }}
      className="px-4 pt-4 pb-6"
    >
      <button
        type="button"
        onClick={onBack}
        data-ocid="concepts.back.button"
        className="flex items-center gap-1 text-primary text-sm font-medium mb-4"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="rounded-2xl p-4 mb-4" style={{ background: topic.bg }}>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
          style={{ background: `${topic.color}22`, color: topic.color }}
        >
          {topic.icon}
        </div>
        <h1 className="text-lg font-bold text-foreground">{topic.title}</h1>
        <p className="text-xs text-muted-foreground mt-0.5">{topic.subtitle}</p>
      </div>

      <div className="space-y-3">
        <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-2">
            Explanation
          </h3>
          <p className="text-sm text-foreground leading-relaxed">
            {topic.explanation}
          </p>
        </div>

        <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-2">
            Circuit / Visual
          </h3>
          <div className="py-2">{topic.diagram}</div>
        </div>

        {topic.formula && (
          <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-2">
              Formula
            </h3>
            <div className="bg-muted rounded-xl px-3 py-2">
              <code className="text-xs font-mono text-foreground">
                {topic.formula}
              </code>
            </div>
          </div>
        )}

        <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-2">
            Real-Life Application
          </h3>
          <p className="text-sm text-foreground leading-relaxed">
            {topic.realLife}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function ConceptsScreen() {
  const [selected, setSelected] = useState<Topic | null>(null);

  return (
    <div>
      <AnimatePresence mode="wait">
        {selected ? (
          <TopicDetail
            key="detail"
            topic={selected}
            onBack={() => setSelected(null)}
          />
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4 pt-4 pb-6"
          >
            <h1 className="text-lg font-bold text-foreground mb-0.5">
              ECE Concepts
            </h1>
            <p className="text-xs text-muted-foreground mb-4">
              Tap a topic to explore theory & real-life use
            </p>

            <div className="space-y-2.5" data-ocid="concepts.list">
              {topics.map((topic, i) => (
                <motion.button
                  type="button"
                  key={topic.id}
                  onClick={() => setSelected(topic)}
                  data-ocid={`concepts.item.${i + 1}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="w-full bg-card rounded-2xl p-3.5 shadow-card border border-border flex items-center gap-3 text-left hover:shadow-card-hover transition-shadow active:scale-[0.98]"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: topic.bg, color: topic.color }}
                  >
                    {topic.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {topic.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {topic.subtitle}
                    </p>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-muted-foreground shrink-0"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
