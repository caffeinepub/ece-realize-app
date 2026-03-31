import { BookOpen, Home, LayoutGrid, Trophy, User } from "lucide-react";
import { motion } from "motion/react";

export type NavTab = "home" | "concepts" | "simulations" | "quiz" | "profile";

const tabs: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  { id: "home", label: "Home", icon: <Home size={20} /> },
  { id: "concepts", label: "Concepts", icon: <BookOpen size={20} /> },
  { id: "simulations", label: "Simulate", icon: <LayoutGrid size={20} /> },
  { id: "quiz", label: "Quiz", icon: <Trophy size={20} /> },
  { id: "profile", label: "Profile", icon: <User size={20} /> },
];

export function BottomNav({
  active,
  onChange,
}: {
  active: NavTab;
  onChange: (tab: NavTab) => void;
}) {
  return (
    <nav
      className="shrink-0 px-3 pb-3 pt-2"
      style={{ background: "oklch(var(--background))" }}
    >
      <div
        className="flex items-center justify-around bg-card shadow-nav"
        style={{ borderRadius: "28px", padding: "8px 4px" }}
        data-ocid="bottom_nav.panel"
      >
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => onChange(tab.id)}
              data-ocid={`nav.${tab.id}.tab`}
              className="flex flex-col items-center gap-1 px-3 py-1 rounded-2xl transition-all relative"
              aria-label={tab.label}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 bg-primary/10 rounded-2xl"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span
                className={`transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {tab.icon}
              </span>
              <span
                className={`text-[10px] font-medium transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
