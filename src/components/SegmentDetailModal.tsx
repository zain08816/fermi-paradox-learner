import { useEffect, useRef } from "react";
import type { Spread } from "../data/explanations";
import { LearnMoreWikipedia } from "./LearnMoreWikipedia";
import { SpreadIllustration } from "./SpreadIllustration";

type Props = {
  spread: Spread | null;
  onClose: () => void;
};

export function SegmentDetailModal({ spread, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (spread) {
      if (!el.open) el.showModal();
    } else {
      el.close();
    }
  }, [spread]);

  return (
    <dialog
      ref={dialogRef}
      className="segment-modal"
      aria-labelledby={spread ? `modal-title-${spread.id}` : undefined}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {spread ? (
        <div className="segment-modal__panel" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="segment-modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
          <div className="segment-modal__body">
            <SpreadIllustration variant={spread.illustrationVariant} title={spread.title} />
            <div className="segment-modal__text">
              <h2 id={`modal-title-${spread.id}`} className="segment-modal__title">
                {spread.title}
              </h2>
              {spread.hook ? <p className="segment-modal__hook">{spread.hook}</p> : null}
              <p className="segment-modal__copy">{spread.body}</p>
              <LearnMoreWikipedia
                primaryUrl={spread.wikipediaUrl}
                primaryLabel={spread.wikipediaLinkLabel}
                relatedLinks={spread.relatedLinks}
              />
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
