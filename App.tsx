import { useState, useEffect } from "react";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Dashboard } from "./pages/Dashboard";
import { MobileMenu } from "./components/MobileMenu";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./lib/firebase";
import { AnimatePresence, motion } from "framer-motion";
import { translations } from "./lib/i18n";

export default function App() {
  const [currentView, setCurrentView] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [showLangModal, setShowLangModal] = useState(false);
  const [selectedLang, setSelectedLang] = useState("Português");

  useEffect(() => {
    const hasSelectedLang = localStorage.getItem("hasSelectedLanguage");
    const preferredLang = localStorage.getItem("preferredLanguage");
    if (preferredLang) {
      setSelectedLang(preferredLang);
    }
    if (!hasSelectedLang) {
      setShowLangModal(true);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentView("dashboard");
      } else {
        if (currentView === "dashboard") {
          setCurrentView("home");
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentView]);

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleLangContinue = () => {
    localStorage.setItem("hasSelectedLanguage", "true");
    localStorage.setItem("preferredLanguage", selectedLang);
    setShowLangModal(false);
    // Reload to apply language everywhere if needed, or just let state handle it.
    // For simplicity, dispatch an event or just reload, but our Home handles local storage on mount.
    // A quick reload makes sure it applies perfectly everywhere immediately.
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>
        {showLangModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-center p-4"
          >
            <div className="max-w-md w-full bg-[#18181b] p-8 rounded-2xl border border-zinc-800 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">Bem-vindo / Welcome</h2>
              <p className="text-zinc-400 mb-8">Selecione seu idioma para continuar</p>
              
              <div className="flex flex-col gap-3 mb-8">
                {Object.keys(translations).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLang(lang)}
                    className={`w-full py-3 px-4 rounded-xl text-left font-medium transition-colors ${
                      selectedLang === lang
                        ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/30"
                        : "bg-[#09090b] text-zinc-300 border border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <button
                onClick={handleLangContinue}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-semibold py-3 px-4 rounded-xl transition-colors"
              >
                Continuar / Continue
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {currentView === "home" && (
          <Home
            key="home"
            onViewChange={handleViewChange}
            onMenuClick={() => setIsMenuOpen(true)}
          />
        )}
        {currentView === "login" && (
          <Login key="login" onViewChange={handleViewChange} />
        )}
        {currentView === "signup" && (
          <Signup key="signup" onViewChange={handleViewChange} />
        )}
        {currentView === "dashboard" && (
          <Dashboard key="dashboard" onViewChange={handleViewChange} />
        )}
      </AnimatePresence>

      {currentView !== "dashboard" && (
        <MobileMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onViewChange={handleViewChange}
        />
      )}
    </>
  );
}
