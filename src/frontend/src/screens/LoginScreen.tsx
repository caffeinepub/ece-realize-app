import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function LoginScreen() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div
      className="flex flex-col items-center justify-center h-full px-8"
      style={{
        background:
          "linear-gradient(145deg, #1a4fc4 0%, #2F6FED 50%, #5b8ff5 100%)",
      }}
      data-ocid="login.section"
    >
      <motion.div
        className="flex flex-col items-center gap-6 w-full max-w-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-xl">
          <img
            src="/assets/generated/ece-logo-transparent.dim_200x200.png"
            alt="ECE Realize"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">ECE Realize</h1>
          <p className="text-blue-100 text-sm mt-1">
            Sign in to track your progress
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 w-full flex flex-col gap-4">
          <p className="text-white text-sm text-center leading-relaxed">
            Access simulations, quizzes, and AI doubt solving — personalized for
            your ECE journey.
          </p>
          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="w-full bg-white text-primary hover:bg-blue-50 font-semibold rounded-xl"
            data-ocid="login.primary_button"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In to Continue"
            )}
          </Button>
          <p className="text-white/60 text-xs text-center">
            Secure login via Internet Identity
          </p>
        </div>
      </motion.div>
    </div>
  );
}
