import { Award, BookOpen, Star, Target, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";

interface QuizResult {
  topic: string;
  score: number;
  date: number;
}

const topicLabels: Record<string, string> = {
  "rc-circuits": "RC Circuits",
  amplifiers: "Amplifiers",
  filters: "Filters",
};

function BadgeDisplay({ score, topic }: { score: number; topic: string }) {
  const isSilver = score >= 60 && score < 80;
  const isGold = score >= 80;

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
          isGold
            ? "bg-yellow-50 border-yellow-400"
            : isSilver
              ? "bg-slate-50 border-slate-400"
              : "bg-orange-50 border-orange-400"
        }`}
      >
        {isGold ? (
          <Trophy size={20} className="text-yellow-500" />
        ) : isSilver ? (
          <Star size={20} className="text-slate-500" />
        ) : (
          <Award size={20} className="text-orange-500" />
        )}
      </div>
      <span className="text-[10px] font-medium text-muted-foreground text-center leading-tight">
        {topicLabels[topic] ?? topic}
      </span>
      <span
        className={`text-[10px] font-bold ${
          isGold
            ? "text-yellow-600"
            : isSilver
              ? "text-slate-600"
              : "text-orange-600"
        }`}
      >
        {score}%
      </span>
    </div>
  );
}

export function ProfileScreen() {
  const results: QuizResult[] = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("ece_quiz_results") || "[]");
    } catch {
      return [];
    }
  }, []);

  const displayResults: QuizResult[] =
    results.length > 0
      ? results
      : [
          { topic: "rc-circuits", score: 80, date: Date.now() - 86400000 },
          { topic: "filters", score: 60, date: Date.now() - 43200000 },
        ];

  const avgScore =
    displayResults.reduce((acc, r) => acc + r.score, 0) / displayResults.length;

  const stats = [
    {
      label: "Quizzes Done",
      value: displayResults.length,
      icon: <Target size={18} />,
      color: "#2F80ED",
      bg: "#EBF3FE",
    },
    {
      label: "Avg Score",
      value: `${Math.round(avgScore)}%`,
      icon: <BookOpen size={18} />,
      color: "#1FB6C9",
      bg: "#E8F8FA",
    },
    {
      label: "Badges",
      value: displayResults.length,
      icon: <Trophy size={18} />,
      color: "#F59E0B",
      bg: "#FEF3CD",
    },
  ];

  return (
    <div className="px-4 pt-4 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-5"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
          <span className="text-xl font-bold text-primary-foreground">ST</span>
        </div>
        <div>
          <h2 className="text-base font-bold text-foreground">Student</h2>
          <p className="text-xs text-muted-foreground">ECE Learner</p>
          <div className="flex items-center gap-1 mt-1">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-[11px] text-muted-foreground">
              Active learner
            </span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-card rounded-2xl p-3 shadow-card border border-border flex flex-col items-center gap-1.5"
            data-ocid={`profile.stat.item.${i + 1}`}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: s.bg, color: s.color }}
            >
              {s.icon}
            </div>
            <span className="text-base font-bold text-foreground">
              {s.value}
            </span>
            <span className="text-[10px] text-muted-foreground text-center">
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="bg-card rounded-2xl p-4 shadow-card border border-border mb-3">
        <h3 className="text-sm font-bold text-foreground mb-3">
          Earned Badges
        </h3>
        {displayResults.length === 0 ? (
          <div
            data-ocid="profile.badges.empty_state"
            className="text-center py-4"
          >
            <p className="text-xs text-muted-foreground">
              Complete quizzes to earn badges!
            </p>
          </div>
        ) : (
          <div className="flex gap-4 flex-wrap">
            {displayResults.map((r) => (
              <BadgeDisplay
                key={`${r.topic}-${r.date}`}
                score={r.score}
                topic={r.topic}
              />
            ))}
          </div>
        )}
      </div>

      <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
        <h3 className="text-sm font-bold text-foreground mb-3">
          Recent Activity
        </h3>
        <div className="space-y-2" data-ocid="profile.activity.list">
          {displayResults
            .slice(-4)
            .reverse()
            .map((r, i) => (
              <div
                key={`activity-${r.topic}-${r.date}`}
                data-ocid={`profile.activity.item.${i + 1}`}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div>
                  <p className="text-xs font-medium text-foreground">
                    {topicLabels[r.topic] ?? r.topic} Quiz
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {new Date(r.date).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    r.score >= 80
                      ? "bg-yellow-50 text-yellow-600"
                      : r.score >= 60
                        ? "bg-slate-50 text-slate-600"
                        : "bg-orange-50 text-orange-600"
                  }`}
                >
                  {r.score}%
                </span>
              </div>
            ))}
        </div>
      </div>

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
