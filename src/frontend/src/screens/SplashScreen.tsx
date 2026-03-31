import { Zap } from "lucide-react";
import { motion } from "motion/react";

export function SplashScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      className="flex-1 flex flex-col items-center justify-center min-h-screen bg-primary"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-20 h-20 rounded-3xl bg-white/20 flex items-center justify-center">
          <Zap size={40} className="text-white" fill="white" />
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            ECE Realize
          </h1>
          <p className="text-white/70 mt-1 text-sm">
            Engineering made intuitive
          </p>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onClick={onStart}
        data-ocid="splash.primary_button"
        className="mt-16 px-10 py-3 rounded-2xl bg-white text-primary font-semibold text-sm shadow-lg transition-transform active:scale-95"
      >
        Get Started
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-6 text-white/60 text-xs"
      >
        For ECE Students
      </motion.p>
    </motion.div>
  );
}
