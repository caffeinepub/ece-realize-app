import { Progress } from "@/components/ui/progress";
import { Award, Star, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface Question {
  q: string;
  options: string[];
  answer: number;
}

const quizData: Record<string, { title: string; questions: Question[] }> = {
  "rc-circuits": {
    title: "RC Circuits",
    questions: [
      {
        q: "What does the time constant τ represent in an RC circuit?",
        options: [
          "Time for full charge",
          "Time to reach 63.2% of full charge",
          "Time to reach 50% of full charge",
          "Time for full discharge",
        ],
        answer: 1,
      },
      {
        q: "If R = 10kΩ and C = 100μF, what is τ?",
        options: ["1 ms", "10 ms", "1 s", "100 ms"],
        answer: 2,
      },
      {
        q: "In a capacitor, what does Q = CV mean?",
        options: [
          "Charge equals current times voltage",
          "Charge equals capacitance times voltage",
          "Quality factor formula",
          "Coulombs per volt squared",
        ],
        answer: 1,
      },
      {
        q: "What is the impedance of a capacitor at DC (f = 0)?",
        options: ["Zero", "Infinite", "Equals resistance", "Equals 1/C"],
        answer: 1,
      },
      {
        q: "After 5τ, a capacitor is approximately:",
        options: [
          "50% charged",
          "63.2% charged",
          "86.5% charged",
          "99.3% charged",
        ],
        answer: 3,
      },
    ],
  },
  amplifiers: {
    title: "Amplifiers",
    questions: [
      {
        q: "In a Common Emitter amplifier, what is the phase shift between input and output?",
        options: ["0°", "90°", "180°", "270°"],
        answer: 2,
      },
      {
        q: "Voltage gain Av = -Rc/re. If Rc = 4.7kΩ and re = 26Ω, what is |Av|?",
        options: ["~18", "~181", "~1810", "~4700"],
        answer: 1,
      },
      {
        q: "What is the purpose of biasing in a BJT amplifier?",
        options: [
          "Increase frequency",
          "Set the operating (Q) point",
          "Filter noise",
          "Increase bandwidth",
        ],
        answer: 1,
      },
      {
        q: "A transistor has Ic = 2 mA. What is re?",
        options: ["13 Ω", "26 Ω", "52 Ω", "104 Ω"],
        answer: 0,
      },
      {
        q: "Gain in dB = 20·log₁₀(Av). If Av = 100, gain is:",
        options: ["20 dB", "40 dB", "60 dB", "100 dB"],
        answer: 1,
      },
    ],
  },
  filters: {
    title: "Filters",
    questions: [
      {
        q: "The cutoff frequency of an RC low pass filter is:",
        options: ["f = 2πRC", "f = RC/2π", "f = 1/(2πRC)", "f = 2π/RC"],
        answer: 2,
      },
      {
        q: "At the cutoff frequency, the output voltage is:",
        options: [
          "Equal to input",
          "0.707 × input (−3 dB)",
          "0.5 × input (−6 dB)",
          "Zero",
        ],
        answer: 1,
      },
      {
        q: "Which filter type passes a specific band of frequencies?",
        options: ["Low Pass", "High Pass", "Band Pass", "Band Stop"],
        answer: 2,
      },
      {
        q: "In a High Pass Filter, the capacitor is placed:",
        options: [
          "In parallel with the resistor",
          "In series with the signal path",
          "Between output and ground",
          "After the resistor",
        ],
        answer: 1,
      },
      {
        q: "A notch filter (band-stop) is used to:",
        options: [
          "Amplify a single frequency",
          "Remove a specific frequency (e.g., 50Hz hum)",
          "Pass all frequencies",
          "Double the bandwidth",
        ],
        answer: 1,
      },
    ],
  },
};

type QuizTopic = keyof typeof quizData;

function Badge({ score }: { score: number }) {
  if (score >= 80) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div className="w-16 h-16 rounded-full bg-yellow-50 border-2 border-yellow-400 flex items-center justify-center">
          <Trophy size={28} className="text-yellow-500" />
        </div>
        <span className="text-xs font-bold text-yellow-600">Gold Badge 🥇</span>
      </div>
    );
  }
  if (score >= 60) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div className="w-16 h-16 rounded-full bg-slate-50 border-2 border-slate-400 flex items-center justify-center">
          <Star size={28} className="text-slate-500" />
        </div>
        <span className="text-xs font-bold text-slate-600">
          Silver Badge 🥈
        </span>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-16 h-16 rounded-full bg-orange-50 border-2 border-orange-400 flex items-center justify-center">
        <Award size={28} className="text-orange-500" />
      </div>
      <span className="text-xs font-bold text-orange-600">Bronze Badge 🥉</span>
    </div>
  );
}

export function QuizScreen() {
  const [topic, setTopic] = useState<QuizTopic | "">("");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [phase, setPhase] = useState<"select" | "quiz" | "result">("select");

  const quiz = topic ? quizData[topic] : null;

  useEffect(() => {
    if (topic) {
      setCurrentQ(0);
      setSelected(null);
      setAnswers([]);
      setPhase("quiz");
    }
  }, [topic]);

  function handleAnswer(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    setTimeout(() => {
      const newAnswers = [...answers, idx];
      setAnswers(newAnswers);
      setSelected(null);
      if (currentQ + 1 >= (quiz?.questions.length ?? 0)) {
        setPhase("result");
        const correct = newAnswers.filter(
          (a, i) => a === quiz?.questions[i].answer,
        ).length;
        const scoreVal = Math.round((correct / newAnswers.length) * 100);
        const stored = JSON.parse(
          localStorage.getItem("ece_quiz_results") || "[]",
        );
        stored.push({ topic, score: scoreVal, date: Date.now() });
        localStorage.setItem("ece_quiz_results", JSON.stringify(stored));
      } else {
        setCurrentQ((q) => q + 1);
      }
    }, 700);
  }

  function resetQuiz() {
    setTopic("");
    setPhase("select");
    setCurrentQ(0);
    setSelected(null);
    setAnswers([]);
  }

  const correctCount = quiz
    ? answers.filter((a, i) => a === quiz.questions[i]?.answer).length
    : 0;
  const score =
    answers.length > 0 ? Math.round((correctCount / answers.length) * 100) : 0;

  if (phase === "select" || !quiz) {
    return (
      <div className="px-4 pt-4 pb-6">
        <h1 className="text-lg font-bold text-foreground mb-0.5">
          Quiz & Gamification
        </h1>
        <p className="text-xs text-muted-foreground mb-5">
          Test your ECE knowledge and earn badges
        </p>

        <div className="space-y-3" data-ocid="quiz.topic.list">
          {Object.entries(quizData).map(([key, val], i) => (
            <motion.button
              type="button"
              key={key}
              onClick={() => setTopic(key as QuizTopic)}
              data-ocid={`quiz.topic.item.${i + 1}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="w-full bg-card rounded-2xl p-4 shadow-card border border-border flex items-center gap-3 text-left hover:shadow-card-hover transition-shadow active:scale-[0.98]"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Trophy size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {val.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {val.questions.length} questions · MCQ
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  if (phase === "result") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="px-4 pt-4 pb-6"
        data-ocid="quiz.result.panel"
      >
        <div className="bg-card rounded-2xl p-6 shadow-card border border-border text-center">
          <Badge score={score} />
          <h2 className="text-xl font-bold text-foreground mt-4">{score}%</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {correctCount} / {answers.length} correct
          </p>
          <div className="mt-4 mb-5">
            <Progress value={score} className="h-2" />
          </div>
          <p className="text-sm text-foreground mb-6">
            {score >= 80
              ? "Excellent! You've mastered this topic! 🎉"
              : score >= 60
                ? "Good job! Keep practicing to improve."
                : "Keep studying — you'll get there! 💪"}
          </p>
          <button
            type="button"
            onClick={resetQuiz}
            data-ocid="quiz.retry.button"
            className="w-full py-3 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm"
          >
            Try Another Topic
          </button>
        </div>
      </motion.div>
    );
  }

  const question = quiz.questions[currentQ];
  const progress = (currentQ / quiz.questions.length) * 100;

  return (
    <div className="px-4 pt-4 pb-6" data-ocid="quiz.panel">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs text-muted-foreground">{quiz.title}</p>
          <p className="text-sm font-semibold text-foreground">
            Question {currentQ + 1} / {quiz.questions.length}
          </p>
        </div>
        <button
          type="button"
          onClick={resetQuiz}
          data-ocid="quiz.cancel.button"
          className="text-xs text-muted-foreground"
        >
          Exit
        </button>
      </div>

      <Progress
        value={progress}
        className="h-1.5 mb-4"
        data-ocid="quiz.progress.loading_state"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <div className="bg-card rounded-2xl p-4 shadow-card border border-border mb-4">
            <p className="text-sm font-medium text-foreground leading-relaxed">
              {question.q}
            </p>
          </div>

          <div className="space-y-2.5" data-ocid="quiz.options.list">
            {question.options.map((opt, i) => {
              let style = "bg-card border border-border text-foreground";
              if (selected !== null) {
                if (i === question.answer) {
                  style = "bg-green-50 border-green-400 text-green-700";
                } else if (i === selected && i !== question.answer) {
                  style = "bg-red-50 border-red-400 text-red-700";
                }
              }
              return (
                <button
                  type="button"
                  key={opt}
                  onClick={() => handleAnswer(i)}
                  data-ocid={`quiz.option.item.${i + 1}`}
                  className={`w-full text-left rounded-xl px-4 py-3 text-sm font-medium shadow-xs transition-all ${style} ${
                    selected === null
                      ? "hover:bg-primary/5 hover:border-primary/30 active:scale-[0.98]"
                      : ""
                  }`}
                >
                  <span className="text-muted-foreground mr-2">
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
