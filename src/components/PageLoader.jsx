import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsHidden(true), 100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#111] transition-all duration-700 ${isHidden ? 'pointer-events-none invisible opacity-0' : 'visible opacity-100'}`}
      aria-label="Loading portfolio"
      role="status"
    >
      <h1 className="flex items-center gap-4 text-center text-5xl font-extrabold tracking-[-0.08em] text-paper sm:text-7xl">
        <span className="animate-pulse">ADARSH</span>
        <span className="h-12 w-px bg-lime sm:h-16" />
        <span className="animate-pulse">MAURYA</span>
      </h1>
    </div>
  );
}
