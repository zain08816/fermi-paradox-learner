import type { Spread } from "../data/explanations";
import { SpreadIllustration } from "./SpreadIllustration";

type Props = {
  spread: Spread;
  visited: boolean;
  onOpen: () => void;
};

export function SegmentCard({ spread, visited, onOpen }: Props) {
  return (
    <article className="segment-card">
      <button
        type="button"
        className="segment-card__open"
        onClick={onOpen}
        aria-labelledby={`card-title-${spread.id}`}
      >
        <div className="segment-card__art">
          <SpreadIllustration variant={spread.illustrationVariant} title={spread.title} />
        </div>
        <div className="segment-card__meta">
          <h3 id={`card-title-${spread.id}`} className="segment-card__title">
            {spread.title}
            {visited ? (
              <span className="segment-card__visited" title="Opened before">
                ✦
              </span>
            ) : null}
          </h3>
          {spread.hook ? <p className="segment-card__hook">{spread.hook}</p> : null}
          <p className="segment-card__teaser">{spread.body}</p>
          <span className="segment-card__cta">Open for full text and Wikipedia links</span>
        </div>
      </button>
    </article>
  );
}
