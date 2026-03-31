import { ChevronDown, ChevronUp, Package } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface Experiment {
  id: string;
  title: string;
  subtitle: string;
  concept: string;
  materials: string[];
  steps: string[];
  emoji: string;
}

const experiments: Experiment[] = [
  {
    id: "rc-circuit",
    title: "RC Charging Circuit",
    subtitle: "Observe capacitor charging through an LED",
    concept:
      "τ = RC — The time constant determines how quickly a capacitor charges to ~63% of the supply voltage.",
    emoji: "⚡",
    materials: [
      "9V battery",
      "100Ω resistor",
      "100µF electrolytic capacitor",
      "LED (any color)",
      "Connecting wires",
      "Breadboard",
    ],
    steps: [
      "Place the 100Ω resistor on the breadboard.",
      "Connect the resistor in series with the 100µF capacitor (mind polarity — long leg is +).",
      "Place the LED across the capacitor terminals.",
      "Connect the 9V battery to the circuit.",
      "Observe: the LED glows brightly at first, then dims as the capacitor charges.",
      "Disconnect and reconnect the battery to repeat the effect.",
    ],
  },
  {
    id: "fm-antenna",
    title: "Simple FM Antenna",
    subtitle: "Build a resonant antenna with copper wire",
    concept:
      "Resonant antenna length = λ/2. For FM (88–108 MHz), λ/2 ≈ 72–85 cm, so ~75 cm wire works well.",
    emoji: "📡",
    materials: [
      "75 cm copper wire (insulated)",
      "FM radio receiver",
      "Wire stripper",
      "Tape",
    ],
    steps: [
      "Cut a 75 cm length of copper wire.",
      "Strip 1 cm of insulation from each end.",
      "Connect one bare end to the antenna port of your FM radio.",
      "Extend the wire vertically (use tape to stick it to a wall).",
      "Tune to an FM station and compare signal quality with and without the antenna.",
      "Try different lengths (50 cm, 100 cm) and compare reception.",
    ],
  },
  {
    id: "led-resistor",
    title: "LED + Resistor Circuit",
    subtitle: "Learn current limiting with a simple LED circuit",
    concept:
      "Current limiting: I = (Vs − Vf) / R. For a red LED (Vf = 2V) at 5V with 330Ω: I = (5−2)/330 ≈ 9 mA — safe for the LED.",
    emoji: "💡",
    materials: [
      "LED (red or green)",
      "330Ω resistor",
      "5V USB power source or power bank",
      "Breadboard",
      "Jumper wires",
      "USB breakout board (optional)",
    ],
    steps: [
      "Insert the LED into the breadboard (long leg = anode = positive).",
      "Connect the 330Ω resistor in series with the LED anode.",
      "Connect the free resistor end to the positive 5V supply.",
      "Connect the LED cathode (short leg) to GND.",
      "Power up and observe: the LED lights up safely.",
      "Try removing the resistor (briefly!) and observe — the LED burns out, demonstrating why current limiting is essential.",
    ],
  },
];

export function ExperimentsScreen() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-3 p-4 pb-6">
      <motion.div
        className="pt-2 mb-1"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <h1 className="text-xl font-bold text-foreground">Daily Experiments</h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Build real circuits with household items
        </p>
      </motion.div>

      {experiments.map((exp, i) => (
        <motion.div
          key={exp.id}
          className="bg-card rounded-2xl shadow-card overflow-hidden"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
        >
          <button
            type="button"
            className="w-full p-4 text-left flex items-center gap-3"
            onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}
            data-ocid={`experiments.${exp.id}.toggle`}
          >
            <span className="text-2xl">{exp.emoji}</span>
            <div className="flex-1">
              <div className="font-semibold text-foreground text-sm">
                {exp.title}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {exp.subtitle}
              </div>
            </div>
            {expanded === exp.id ? (
              <ChevronUp size={18} className="text-muted-foreground shrink-0" />
            ) : (
              <ChevronDown
                size={18}
                className="text-muted-foreground shrink-0"
              />
            )}
          </button>

          <AnimatePresence initial={false}>
            {expanded === exp.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 flex flex-col gap-3">
                  <div className="bg-accent rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Package size={14} className="text-accent-foreground" />
                      <span className="text-xs font-semibold text-accent-foreground">
                        Materials needed
                      </span>
                    </div>
                    <ul className="flex flex-col gap-1">
                      {exp.materials.map((m) => (
                        <li
                          key={m}
                          className="text-xs text-accent-foreground/90 flex gap-1.5"
                        >
                          <span className="text-primary mt-0.5">•</span>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2">
                    {exp.steps.map((step) => (
                      <div key={step} className="flex gap-3 items-start">
                        <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {exp.steps.indexOf(step) + 1}
                        </span>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-secondary rounded-xl p-3 border border-border">
                    <p className="text-xs font-semibold text-foreground mb-1">
                      ⚛️ Concept
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {exp.concept}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
