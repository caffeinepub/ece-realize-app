import {
  Bell,
  BookOpen,
  Brain,
  FlaskConical,
  LayoutGrid,
  Search,
  Trophy,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type { NavTab } from "../components/BottomNav";

const features = [
  {
    id: "concepts" as NavTab,
    title: "Concept Mapping",
    desc: "Theory → Real life",
    icon: <BookOpen size={22} />,
    color: "#2F80ED",
    bg: "#EBF3FE",
  },
  {
    id: "simulations" as NavTab,
    title: "Simulations",
    desc: "Interactive circuits",
    icon: <LayoutGrid size={22} />,
    color: "#1FB6C9",
    bg: "#E8F8FA",
  },
  {
    id: "concepts" as NavTab,
    title: "Daily Experiments",
    desc: "DIY with household items",
    icon: <FlaskConical size={22} />,
    color: "#7C3AED",
    bg: "#F3EFFE",
  },
  {
    id: "concepts" as NavTab,
    title: "AI Doubt Solver",
    desc: "Ask any ECE question",
    icon: <Brain size={22} />,
    color: "#0EA271",
    bg: "#E7F8F2",
  },
  {
    id: "quiz" as NavTab,
    title: "Quiz & Badges",
    desc: "Test your knowledge",
    icon: <Trophy size={22} />,
    color: "#F59E0B",
    bg: "#FEF3CD",
  },
];

const recommended = [
  { title: "RC Circuit Basics", tag: "Concepts", time: "5 min read" },
  { title: "AM vs FM Modulation", tag: "Concepts", time: "7 min read" },
];

function ProgressRing({
  percent,
  label,
  color = "#2F80ED",
}: {
  percent: number;
  label: string;
  color?: string;
}) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dash = (percent / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg
        width="72"
        height="72"
        viewBox="0 0 72 72"
        role="img"
        aria-label={`${label}: ${percent}%`}
      >
        <circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth="6"
        />
        <circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
          transform="rotate(-90 36 36)"
        />
        <text
          x="36"
          y="40"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#111827"
        >
          {percent}%
        </text>
      </svg>
      <span className="text-xs text-muted-foreground font-medium">{label}</span>
    </div>
  );
}

export function HomeScreen({
  onNavigate,
}: { onNavigate: (tab: NavTab) => void }) {
  return (
    <div className="px-4 pt-4 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
            <Zap size={16} className="text-primary-foreground" fill="white" />
          </div>
          <span className="font-bold text-foreground text-base">
            ECE Realize
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-ocid="home.notification.button"
            className="w-8 h-8 rounded-full bg-card shadow-xs border border-border flex items-center justify-center text-muted-foreground"
            aria-label="Notifications"
          >
            <Bell size={15} />
          </button>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-xs font-bold text-primary-foreground">
              ST
            </span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          placeholder="Search concepts, simulations, topics…"
          data-ocid="home.search_input"
          className="w-full bg-card border border-border rounded-2xl pl-9 pr-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground shadow-xs focus:border-primary/40 transition-colors"
        />
      </div>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-primary rounded-3xl p-5 mb-5 relative overflow-hidden"
      >
        <div
          className="absolute -right-6 -top-6 w-28 h-28 rounded-full opacity-20"
          style={{ background: "white" }}
        />
        <div
          className="absolute -right-2 bottom-2 w-16 h-16 rounded-full opacity-10"
          style={{ background: "white" }}
        />
        <p className="text-white/80 text-xs font-medium mb-1">
          Hello, Student! 👋
        </p>
        <h1 className="text-white font-bold text-xl leading-tight mb-2">
          Unlock Your Engineering Potential
        </h1>
        <p className="text-white/70 text-xs mb-4">
          Master ECE concepts through real-world applications
        </p>
        <button
          type="button"
          onClick={() => onNavigate("concepts")}
          data-ocid="home.explore_dashboard.primary_button"
          className="bg-white text-primary text-sm font-semibold px-4 py-2 rounded-xl shadow-xs transition-transform active:scale-95"
        >
          Explore Dashboard
        </button>
      </motion.div>

      {/* Feature Cards */}
      <div className="mb-5">
        <h2 className="text-sm font-bold text-foreground mb-3">
          Explore Your Learning Tools
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {features.map((f, i) => (
            <motion.button
              type="button"
              key={f.title}
              onClick={() => onNavigate(f.id)}
              data-ocid={`home.feature.item.${i + 1}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="bg-card rounded-2xl p-3.5 shadow-card text-left border border-border hover:shadow-card-hover transition-shadow active:scale-[0.98]"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-2.5"
                style={{ background: f.bg, color: f.color }}
              >
                {f.icon}
              </div>
              <p className="text-xs font-semibold text-foreground leading-tight">
                {f.title}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {f.desc}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Progress + Recommendations */}
      <div className="space-y-3">
        {/* Progress */}
        <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
          <h3 className="text-sm font-bold text-foreground mb-3">
            My Progress
          </h3>
          <div className="flex items-center justify-around">
            <ProgressRing percent={65} label="Concepts" color="#2F80ED" />
            <ProgressRing percent={42} label="Labs" color="#1FB6C9" />
            <ProgressRing percent={78} label="Quizzes" color="#7C3AED" />
          </div>
        </div>

        {/* Recommended */}
        <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
          <h3 className="text-sm font-bold text-foreground mb-3">
            Recommended For You
          </h3>
          <div className="space-y-2.5">
            {recommended.map((r) => (
              <div
                key={r.title}
                data-ocid={`home.recommended.item.${recommended.indexOf(r) + 1}`}
                className="flex items-center justify-between p-2.5 rounded-xl bg-background"
              >
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    {r.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {r.tag} · {r.time}
                  </p>
                </div>
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                  <BookOpen size={12} className="text-primary" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-[10px] text-muted-foreground mt-6">
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          Built with love using caffeine.ai
        </a>
      </p>
    </div>
  );
}
