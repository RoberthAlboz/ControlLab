import { useEffect, useState } from "react";

export function usePresence(open: boolean, exitDuration: number) {
  const [present, setPresent] = useState(open);

  useEffect(() => {
    if (open) {
      setPresent(true);
      return;
    }
    if (!present) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(
      () => setPresent(false),
      reducedMotion ? 0 : exitDuration
    );
    return () => window.clearTimeout(timeout);
  }, [open, present, exitDuration]);

  return open || present;
}
