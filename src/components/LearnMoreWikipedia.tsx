import type { RelatedLink } from "../data/explanations";

type Props = {
  primaryUrl: string;
  primaryLabel: string;
  relatedLinks?: RelatedLink[];
};

export function LearnMoreWikipedia({ primaryUrl, primaryLabel, relatedLinks }: Props) {
  return (
    <aside className="learn-more" aria-labelledby="learn-more-heading">
      <h2 id="learn-more-heading" className="learn-more__title">
        Learn more on Wikipedia
      </h2>
      <a
        className="learn-more__primary"
        href={primaryUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read <span className="learn-more__em">{primaryLabel}</span>
        <span aria-hidden> ↗</span>
      </a>
      {relatedLinks && relatedLinks.length > 0 ? (
        <ul className="learn-more__related">
          {relatedLinks.map((link) => (
            <li key={`${link.label}-${link.url}`}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </aside>
  );
}
