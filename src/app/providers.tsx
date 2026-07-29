"use client";

/**
 * CRY WITHIN — Client Providers
 * Wraps client-side state and providers: loading screen orchestration,
 * Navbar, Footer, and the main content area.
 *
 * Separated from layout.tsx so Server Components remain unaffected.
 */

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/screens/LoadingScreen";
import ScrollProgress from "@/components/ui/ScrollProgress";

// =============================================================================
// Loading Screen Key
// =============================================================================

const LOADING_SHOWN_KEY = "cw_loading_shown";

// =============================================================================
// ClientProviders
// =============================================================================

interface ClientProvidersProps {
  children: React.ReactNode;
}

export default function ClientProviders({ children }: ClientProvidersProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // Only show loading screen once per session
    const hasShown = sessionStorage.getItem(LOADING_SHOWN_KEY);
    if (hasShown) {
      setIsLoading(false);
    }
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    try {
      sessionStorage.setItem(LOADING_SHOWN_KEY, "true");
    } catch {
      // sessionStorage may be unavailable in some contexts
    }
  };

  // Prevent SSR mismatch
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-[#080808]" aria-hidden="true" />
    );
  }

  return (
    <>
      {/* Loading Screen — only shown on first visit per session */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen
            key="loading-screen"
            onComplete={handleLoadingComplete}
            minDuration={3500}
          />
        )}
      </AnimatePresence>

      {/* Main App Shell */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            key="app-shell"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col min-h-screen"
          >
            <ScrollProgress />

            {/* Sticky Navbar */}
            <Navbar />

            {/* Page Content */}
            <main
              id="main-content"
              className="flex-1 pt-[80px]"
              tabIndex={-1}
            >
              {children}
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
