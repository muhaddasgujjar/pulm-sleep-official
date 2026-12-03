import { GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL, REVIEWS, REVIEW_AVERAGE, type Review } from "@/lib/reviews";

function GoogleG({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Stars({ rating, label }: { rating: number; label?: boolean }) {
  return (
    <span className="rv-stars" role={label ? "img" : undefined} aria-label={label ? `${rating} out of 5 stars` : undefined} aria-hidden={label ? undefined : true}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} style={{ "--s": i }} className={i < Math.round(rating) ? "on" : undefined} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z" />
        </svg>
      ))}
    </span>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

function ReviewCard({ r, copy }: { r: Review; copy?: boolean }) {
  return (
    <li className={r.text.length > 300 ? "rv-card fr wide" : "rv-card fr"} aria-hidden={copy || undefined}>
      <figure>
        <div className="rv-head">
          <span className="rv-av" aria-hidden="true">
            {initials(r.name)}
          </span>
          <figcaption>
            <b>{r.name}</b>
            <span className="rv-src">
              <GoogleG size={14} /> Google review
            </span>
          </figcaption>
        </div>
        <Stars rating={r.rating} label={!copy} />
        <blockquote>{r.text}</blockquote>
      </figure>
    </li>
  );
}

/**
 * Patient reviews from Google, word for word. The cards glide past in a loop (paused on hover or keyboard focus,
 * static and scrollable with reduced motion). The second copy of the list only makes the loop seamless and is
 * hidden from screen readers. No third-party widget or script: the links go straight to the Google listing.
 */
export function Reviews() {
  const avg = REVIEW_AVERAGE.toFixed(1);
  return (
    <section className="rv" aria-labelledby="reviews-title" id="reviews">
      <div className="rv-top">
        <div>
          <p className="eb">Patient reviews</p>
          <h2 id="reviews-title" className="h2" style={{ marginTop: "10px" }}>
            In our patients&rsquo; words.
          </h2>
        </div>
        <div className="rv-summary fr">
          <GoogleG size={34} />
          <div>
            <div className="rv-score">
              <b>{avg}</b>
              <Stars rating={REVIEW_AVERAGE} label />
            </div>
            <p>
              {REVIEWS.length} Google reviews
            </p>
          </div>
        </div>
      </div>

      <div className="rv-marquee" tabIndex={0} aria-label="Patient reviews, scrollable">
        <ul className="rv-track">
          {REVIEWS.map((r) => (
            <ReviewCard key={r.name} r={r} />
          ))}
          {REVIEWS.map((r) => (
            <ReviewCard key={`${r.name}-copy`} r={r} copy />
          ))}
        </ul>
      </div>

      <div className="rv-actions">
        <a className="btn bp" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
          {"Read all reviews on Google "}
          <span className="ar">→</span>
        </a>
        <a className="btn bs" href={GOOGLE_WRITE_REVIEW_URL} target="_blank" rel="noopener noreferrer">
          Write a review
        </a>
      </div>
    </section>
  );
}
