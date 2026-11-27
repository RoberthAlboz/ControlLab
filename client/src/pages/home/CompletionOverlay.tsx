import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import StampMark from "@/components/forge/StampMark";
import { usePresence } from "@/lib/use-presence";

export type CompletionCelebration = { title: string; code: string };

/** Carimbo de "módulo concluído"; some sozinho depois de alguns segundos. */
export function CompletionOverlay({
  celebration,
  onClose,
}: {
  celebration: CompletionCelebration | null;
  onClose: () => void;
}) {
  const [displayedCelebration, setDisplayedCelebration] = useState(celebration);
  const present = usePresence(Boolean(celebration), 180);
  const activeCelebration = celebration ?? displayedCelebration;

  useEffect(() => {
    if (celebration) setDisplayedCelebration(celebration);
  }, [celebration]);

  useEffect(() => {
    if (!celebration) return;
    const timeout = window.setTimeout(onClose, 3600);
    return () => window.clearTimeout(timeout);
  }, [celebration]);
  if (!present || !activeCelebration) return null;

  return (
    <div
      className="completion-overlay"
      role="status"
      aria-live="polite"
      data-state={celebration ? "open" : "closing"}
      onClick={onClose}
    >
      <div
        className="completion-island"
        onClick={event => event.stopPropagation()}
      >
        <StampMark />
        <span className="eyebrow">{activeCelebration.code}</span>
        <h2>Módulo concluído</h2>
        <p>{activeCelebration.title}</p>
        <div className="completion-progress">
          <span />
        </div>
        <small>Progresso salvo no banco de dados.</small>
        <button type="button" onClick={onClose}>
          Continuar estudando <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
