import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AIChatButton } from "./components/AIChatButton";
import { BottomNav, type NavTab } from "./components/BottomNav";
import { ConceptsScreen } from "./screens/ConceptsScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { QuizScreen } from "./screens/QuizScreen";
import { SimulationsScreen } from "./screens/SimulationsScreen";
import { SplashScreen } from "./screens/SplashScreen";

const queryClient = new QueryClient();

function AppInner() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<NavTab>("home");

  if (showSplash) {
    return <SplashScreen onStart={() => setShowSplash(false)} />;
  }

  function renderScreen() {
    switch (activeTab) {
      case "home":
        return <HomeScreen onNavigate={setActiveTab} />;
      case "concepts":
        return <ConceptsScreen />;
      case "simulations":
        return <SimulationsScreen />;
      case "quiz":
        return <QuizScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <HomeScreen onNavigate={setActiveTab} />;
    }
  }

  return (
    <>
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
      <BottomNav active={activeTab} onChange={setActiveTab} />
      <AIChatButton />
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-slate-200 flex items-start justify-center">
        <div
          className="relative flex flex-col bg-background"
          style={{
            width: "100%",
            maxWidth: "480px",
            minHeight: "100svh",
            height: "100svh",
            overflowY: "hidden",
          }}
        >
          <AppInner />
        </div>
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}
