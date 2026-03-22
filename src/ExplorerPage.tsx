import { useCallback, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { chapters, spreads } from "./data/explanations";
import { ChapterJumpNav } from "./components/ChapterJumpNav";
import { SegmentCard } from "./components/SegmentCard";
import { SegmentDetailModal } from "./components/SegmentDetailModal";
import { WikiAttribution } from "./components/WikiAttribution";

const STORAGE_KEY = "fermi-paradox-visited";

function loadVisited(): Set<string> {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(arr);
  } catch {
    return new Set();
  }
}

function saveVisited(ids: Set<string>) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

export function ExplorerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const segmentId = searchParams.get("segment") ?? "";

  const activeSpread = useMemo(
    () => (segmentId ? spreads.find((s) => s.id === segmentId) ?? null : null),
    [segmentId],
  );

  const visited = useMemo(() => {
    const next = loadVisited();
    if (activeSpread && !next.has(activeSpread.id)) {
      next.add(activeSpread.id);
      saveVisited(next);
    }
    return next;
  }, [activeSpread]);

  const byChapter = useMemo(() => {
    const map = new Map<string, typeof spreads>();
    for (const ch of chapters) {
      map.set(ch.id, []);
    }
    for (const s of spreads) {
      map.get(s.chapterId)?.push(s);
    }
    return map;
  }, []);

  const openSegment = useCallback(
    (id: string) => {
      setSearchParams({ segment: id });
    },
    [setSearchParams],
  );

  const closeModal = useCallback(() => {
    setSearchParams({});
  }, [setSearchParams]);

  useEffect(() => {
    if (segmentId && !spreads.some((s) => s.id === segmentId)) {
      setSearchParams({});
    }
  }, [segmentId, setSearchParams]);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <div className="book book--overview">
      <header className="book__header book__header--overview">
        <div className="book__brand">
          <span className="book__brand-title">Fermi Paradox</span>
          <span className="book__brand-sub">Browse every idea on one page — open a card for the full story and Wikipedia links</span>
        </div>
        <div className="book__header-actions">
          <button
            type="button"
            className="book__copy"
            onClick={copyLink}
            title="Copy URL to this page. With a segment open, copies ?segment=… for sharing."
          >
            Copy link
          </button>
        </div>
      </header>

      <ChapterJumpNav />

      <main className="overview">
        {chapters.map((ch) => (
          <section key={ch.id} id={`chapter-${ch.id}`} className="overview__chapter" aria-labelledby={`chapter-heading-${ch.id}`}>
            <div className="overview__chapter-head">
              <h2 id={`chapter-heading-${ch.id}`} className="overview__chapter-title">
                {ch.title}
              </h2>
              {ch.subtitle ? <p className="overview__chapter-sub">{ch.subtitle}</p> : null}
            </div>
            <div className="overview__grid">
              {byChapter.get(ch.id)?.map((spread) => (
                <SegmentCard
                  key={spread.id}
                  spread={spread}
                  visited={visited.has(spread.id)}
                  onOpen={() => openSegment(spread.id)}
                />
              ))}
            </div>
          </section>
        ))}
      </main>

      <WikiAttribution />

      <SegmentDetailModal spread={activeSpread} onClose={closeModal} />
    </div>
  );
}
