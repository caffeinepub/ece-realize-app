import { Slider } from "@/components/ui/slider";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

function SineWave({
  frequency,
  amplitude = 30,
  color = "#2F80ED",
  label = "Waveform",
}: {
  frequency: number;
  amplitude?: number;
  color?: string;
  label?: string;
}) {
  const width = 300;
  const height = 80;
  const cx = height / 2;

  const points = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 300; i++) {
      const x = i;
      const y =
        cx + amplitude * Math.sin((i / width) * Math.PI * 2 * frequency);
      pts.push(`${x},${y}`);
    }
    return pts.join(" ");
  }, [frequency, amplitude, cx]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      style={{ maxHeight: height }}
      role="img"
      aria-label={label}
    >
      <line
        x1="0"
        y1={cx}
        x2={width}
        y2={cx}
        stroke="#E5E7EB"
        strokeWidth="1"
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RCSimulator() {
  const [r, setR] = useState([10]); // kΩ
  const [c, setC] = useState([10]); // nF
  const [freq, setFreq] = useState([100]); // Hz

  const rVal = r[0];
  const cVal = c[0];
  const freqVal = freq[0];

  const fc = 1 / (2 * Math.PI * rVal * 1000 * cVal * 1e-9);
  const gain = fc / Math.sqrt(fc * fc + freqVal * freqVal);
  const gainDb = 20 * Math.log10(gain);

  const waveFreq = Math.max(1, Math.min(8, freqVal / 100));

  return (
    <div className="bg-card rounded-2xl p-4 shadow-card border border-border mb-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-foreground">
          RC Phase Shift Oscillator
        </h3>
        <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
          fc ={" "}
          {fc >= 1000 ? `${(fc / 1000).toFixed(1)} kHz` : `${fc.toFixed(0)} Hz`}
        </span>
      </div>

      <div className="bg-muted rounded-xl p-3 mb-4">
        <p className="text-[10px] text-muted-foreground mb-2">
          Output Waveform
        </p>
        <SineWave
          frequency={waveFreq}
          amplitude={28}
          color="#2F80ED"
          label="RC oscillator output waveform"
        />
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="text-xs font-medium text-foreground">
              Resistance (R)
            </span>
            <span className="text-xs text-primary font-semibold">
              {rVal} kΩ
            </span>
          </div>
          <Slider
            min={1}
            max={100}
            step={1}
            value={r}
            onValueChange={setR}
            data-ocid="sim.rc.r.input"
          />
        </div>
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="text-xs font-medium text-foreground">
              Capacitance (C)
            </span>
            <span className="text-xs text-primary font-semibold">
              {cVal} nF
            </span>
          </div>
          <Slider
            min={1}
            max={100}
            step={1}
            value={c}
            onValueChange={setC}
            data-ocid="sim.rc.c.input"
          />
        </div>
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="text-xs font-medium text-foreground">
              Input Frequency
            </span>
            <span className="text-xs text-primary font-semibold">
              {freqVal} Hz
            </span>
          </div>
          <Slider
            min={1}
            max={1000}
            step={1}
            value={freq}
            onValueChange={setFreq}
            data-ocid="sim.rc.freq.input"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="bg-background rounded-xl p-2.5">
          <p className="text-[10px] text-muted-foreground">Signal Gain</p>
          <p className="text-sm font-bold text-foreground">
            {(gain * 100).toFixed(1)}%
          </p>
        </div>
        <div className="bg-background rounded-xl p-2.5">
          <p className="text-[10px] text-muted-foreground">Gain (dB)</p>
          <p className="text-sm font-bold text-foreground">
            {gainDb.toFixed(1)} dB
          </p>
        </div>
      </div>
    </div>
  );
}

function AmplifierSimulator() {
  const [gain, setGain] = useState([10]);
  const [inputFreq, setInputFreq] = useState([3]);

  const gainVal = gain[0];
  const gainDb = 20 * Math.log10(gainVal);

  return (
    <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-foreground">CE Amplifier</h3>
        <span className="text-xs text-purple-600 font-medium bg-purple-50 px-2 py-0.5 rounded-full">
          {gainDb.toFixed(1)} dB
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-muted rounded-xl p-3">
          <p className="text-[10px] text-muted-foreground mb-1">Input</p>
          <SineWave
            frequency={inputFreq[0]}
            amplitude={12}
            color="#6B7280"
            label="Amplifier input signal"
          />
        </div>
        <div className="bg-muted rounded-xl p-3">
          <p className="text-[10px] text-muted-foreground mb-1">
            Output (Amplified)
          </p>
          <SineWave
            frequency={inputFreq[0]}
            amplitude={Math.min(28, gainVal * 2.5)}
            color="#7C3AED"
            label="Amplifier output signal"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="text-xs font-medium text-foreground">
              Voltage Gain (Av)
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: "#7C3AED" }}
            >
              {gainVal}×
            </span>
          </div>
          <Slider
            min={1}
            max={50}
            step={1}
            value={gain}
            onValueChange={setGain}
            data-ocid="sim.amp.gain.input"
          />
        </div>
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="text-xs font-medium text-foreground">
              Signal Frequency
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: "#7C3AED" }}
            >
              {inputFreq[0]} cycles
            </span>
          </div>
          <Slider
            min={1}
            max={8}
            step={1}
            value={inputFreq}
            onValueChange={setInputFreq}
            data-ocid="sim.amp.freq.input"
          />
        </div>
      </div>

      <div className="mt-4 bg-background rounded-xl p-2.5">
        <p className="text-[10px] text-muted-foreground">
          Output Voltage (1V input)
        </p>
        <p className="text-sm font-bold text-foreground">
          {gainVal} V ({gainDb.toFixed(1)} dB)
        </p>
      </div>
    </div>
  );
}

export function SimulationsScreen() {
  return (
    <div className="px-4 pt-4 pb-6">
      <h1 className="text-lg font-bold text-foreground mb-0.5">Simulations</h1>
      <p className="text-xs text-muted-foreground mb-4">
        Adjust sliders to see real-time circuit behavior
      </p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <RCSimulator />
        <AmplifierSimulator />
      </motion.div>
    </div>
  );
}
