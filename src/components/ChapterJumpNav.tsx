import { chapters } from "../data/explanations";

export function ChapterJumpNav() {
  return (
    <nav className="jump-nav" aria-label="Jump to section">
      <span className="jump-nav__label">Jump to</span>
      <ul className="jump-nav__list">
        {chapters.map((ch) => (
          <li key={ch.id}>
            <a className="jump-nav__link" href={`#chapter-${ch.id}`}>
              {ch.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
