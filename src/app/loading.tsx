/**
 * CRY WITHIN — Route Loading Component
 * Next.js 15 App Router loading.tsx — displayed during route transitions.
 * This is separate from the cinematic LoadingScreen shown on first visit.
 */

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808]"
      role="status"
      aria-label="Loading page"
      aria-live="polite"
    >
      {/* Pulsing logo */}
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          {/* Outer glow ring */}
          <div
            className="absolute inset-0 rounded-full animate-ping"
            style={{
              background:
                "radial-gradient(circle, rgba(139,0,0,0.4) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />

          {/* Inner flame icon SVG */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-10 h-10 relative z-10"
            style={{
              filter: "drop-shadow(0 0 8px rgba(139,0,0,0.8))",
            }}
            aria-hidden="true"
          >
            <path
              d="M12 2C12 2 7 7 7 12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12C17 10 16 8 16 8C16 8 14 10 13.5 11C13 10 13 8 12 2Z"
              fill="#8B0000"
            />
            <path
              d="M12 17C9.24 17 7 14.76 7 12C7 12 8 14 10 15C10.5 13 12 12 12 12C12 12 13.5 13 14 15C16 14 17 12 17 12C17 14.76 14.76 17 12 17Z"
              fill="#C0392B"
              opacity="0.8"
            />
          </svg>
        </div>

        {/* Wordmark */}
        <div className="text-center">
          <p
            className="font-cinzel font-black text-sm tracking-[0.4em] uppercase"
            style={{
              color: "#F5F5F5",
              textShadow: "0 0 15px rgba(139,0,0,0.6)",
              animationName: "flicker",
              animationDuration: "4s",
              animationIterationCount: "infinite",
            }}
          >
            CRY <span style={{ color: "#8B0000" }}>WITHIN</span>
          </p>
        </div>

        {/* Minimal progress indicator */}
        <div
          className="w-24 h-px rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.05)" }}
          role="progressbar"
          aria-label="Loading"
          aria-valuetext="Loading"
        >
          <div
            className="h-full rounded-full animate-[shimmer_1.5s_linear_infinite]"
            style={{
              background:
                "linear-gradient(90deg, transparent, #8B0000 50%, transparent)",
              backgroundSize: "200% 100%",
            }}
          />
        </div>
      </div>

      {/* Screen reader text */}
      <span className="sr-only">Loading CRY WITHIN...</span>
    </div>
  );
}
