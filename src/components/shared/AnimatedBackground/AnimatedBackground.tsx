export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-violet-50/40 to-blue-50/60 dark:from-[#050510] dark:via-[#0d0720] dark:to-[#050510]" />

      {/* Orb 1 — violet, top-left */}
      <div className="orb orb-1" />
      {/* Orb 2 — rose/pink, top-right */}
      <div className="orb orb-2" />
      {/* Orb 3 — cyan, bottom-left */}
      <div className="orb orb-3" />
      {/* Orb 4 — blue, bottom-right */}
      <div className="orb orb-4" />
      {/* Orb 5 — purple, center */}
      <div className="orb orb-5" />

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px] dark:bg-[linear-gradient(rgba(139,92,246,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.07)_1px,transparent_1px)]" />

      {/* Noise grain texture for depth */}
      <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.04]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundRepeat: 'repeat', backgroundSize: '128px' }}
      />
    </div>
  );
};
