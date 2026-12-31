import {  useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
// import Button from "./UI/Button";
// import StarRating from "./UI/StarRating";
import Toast from "./UI/Toast";
// import ReviewModal from "./ReviewModal";
// import { getReviews } from "../services/reviewService";
import type { Review } from "../Types";
import { formatShortDate, getInitials } from "../utils";
import { mockReviews } from "./mockData/Reviews";

const REVIEWS_PER_PAGE = 3;

// Oru review card. Chinna component, adhunaala same file.
function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card flex flex-col justify-between">
      <div>
        {/* <StarRating value={review.rating} size={14} /> */}
        <p className="mt-4 text-[14px] leading-relaxed">{review.rating}</p>
        <p className="mt-4 text-[14px] leading-relaxed">“{review.comment}”</p>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <span className="review-avatar">{getInitials(review.name)}</span>
        <div>
          <p className="text-[12px] font-semibold">{review.name}</p>
          <p className="text-[10px] text-muted-foreground">{formatShortDate(review.date)}</p>
        </div>
        <Heart size={14} className="ml-auto text-primary" />
      </div>
    </article>
  );
}

export default function Reviews() {
  // const [reviews, setReviews] = useState<Review[]>([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");
  const [page, setPage] = useState(0); // 0 = first page
  // const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Page load aanadhum reviews fetch pannu
//   useEffect(() => {
//     getReviews()
//       .then(setReviews)
//       .catch(() => setError("Could not load reviews right now."))
//       .finally(() => setLoading(false));
//   }, []);

  // Pagination: 3 reviews oru page
  const totalPages = Math.max(1, Math.ceil(mockReviews.length / REVIEWS_PER_PAGE));
  const visibleReviews = 
  mockReviews.slice(
    page * REVIEWS_PER_PAGE,
    page * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE
  );
//   reviews.slice(
//     page * REVIEWS_PER_PAGE,
//     page * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE
//   );

  // Kadaisi page la next click panna first page ku povum (loop)
  function goNext() {
    setPage((page + 1) % totalPages);
  }
  function goPrev() {
    setPage((page - 1 + totalPages) % totalPages);
  }

  // Pudhu review save aanadhum list oda mela serkkanum
  // function handleNewReview(review: Review) {
  //   setReviews((prev) => [review, ...prev]);
  //   setPage(0);
  //   setToast("Thank you for the love! ♡");
  // }

  return (
    <section id="reviews" className="review-section section-space">
      <div className="cafe-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <Heart size={13} /> THE LOVE IS MUTUAL
            </p>
            <h2 className="section-title mt-4">
              Good words.
              <span className="block font-note text-[0.95em] font-medium italic">
                Even better people.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex flex-col items-end gap-1">
              {/* <StarRating value={5} size={14} /> */}
              <p className="text-[11px]">
                <strong>4.9/5</strong> from 500+ coffee lovers
              </p>
            </div>
            {/* <Button variant="dark" arrow onClick={() => setModalOpen(true)}>
              Leave a little love
            </Button> */}
          </div>
        </div>

        {/* Loading / error / empty / list */}
        {/* {loading && <p className="py-16 text-center text-[13px]">Loading reviews...</p>} */}
        {/* {error && <p className="error-text py-16 text-center">{error}</p>} */}
        {/* {!loading && !error && reviews.length === 0 && ( */}
        {mockReviews.length === 0 && (
          <p className="py-16 text-center text-[13px]">Be the first to leave a review!</p>
        )}

        {visibleReviews.length > 0 && (
          <div className="review-grid">
            {visibleReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}

        {/* Carousel arrows */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4 text-[12px]">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={goPrev}
              className="grid h-9 w-9 place-items-center rounded-full bg-cream transition hover:-translate-y-0.5"
            >
              <ChevronLeft size={16} />
            </button>
            <span>
              {page + 1} / {totalPages}
            </span>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={goNext}
              className="grid h-9 w-9 place-items-center rounded-full bg-cream transition hover:-translate-y-0.5"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* <ReviewModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmitted={handleNewReview}
      /> */}
      <Toast message={toast} onClose={() => setToast(null)} />
    </section>
  );
}