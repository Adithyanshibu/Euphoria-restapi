import React, { useState, useEffect } from 'react';
import StarRating from './StarRating';

interface Review {
  id: number;
  name: string;
  avatar?: string;
  comment: string;
  created_at: string;
  star_set: string[];
  rating: number;
}

interface ReviewComponentProps {
  reviews: Review[];
}

const ReviewComponent = ({ reviews = [] }) => {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 768) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };
    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const maxReviewIndex = Math.max(0, reviews.length - itemsPerView);
  const visibleReviews = reviews.slice(reviewIndex, reviewIndex + itemsPerView);
  const totalSlides = Math.ceil(reviews.length / itemsPerView);
  const goToSlide = (slideIdx: number) => setReviewIndex(slideIdx * itemsPerView);

  return (
    <section className="max-w-[1200px] mx-auto px-4 py-10">
      <div className="flex items-center mb-6 gap-2">
        <div className="w-2 h-5 sm:h-8 bg-purple-600 rounded"></div>
        <h2 className="text-2xl sm:text-4xl font-bold">Feedback</h2>
      </div>
      {reviews.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No reviews yet.</div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          {/* Review Grid */}
          <div className="w-full">
            <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 transition-all duration-300`}>
              {visibleReviews.map((review, idx) => (
                <div key={review.id || idx} className="bg-white rounded-lg border border-[#BEBCBD] shadow p-4 flex flex-col">
                  {/* Avatar and Rating Row */}
                  <div className="flex justify-between w-full mb-2">
                    {review.avatar ? (
                    <img
                        src={`http://localhost:8000${review.avatar}`}
                        alt={review.name}
                        className="w-14 h-14 object-cover"
                    />
                  ) : (
                      <div className="w-14 h-14 rounded-xl bg-gray-400 flex items-center justify-center text-white text-xl font-bold">
                        {review.name?.[0]?.toUpperCase()}
                    </div>
                  )}
                    <StarRating rating={review.rating} />
                    </div>
                  {/* Name and Comment Column */}
                  <div className="flex flex-col w-full">
                    <div className="font-bold text-lg mb-1">{review.name}</div>
                    <div className="text-gray-500 mt-2">{review.comment}</div>
                  </div>
              </div>
            ))}
          </div>
          </div>
          {/* Dots navigation */}
          {totalSlides > 1 && (
          <div className="flex justify-center mt-6 gap-2">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                  className={`w-3 h-3 rounded-full ${Math.floor(reviewIndex / itemsPerView) === idx ? 'bg-gray-800' : 'bg-gray-300'} transition-all`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          )}
        </div>
      )}
    </section>
  );
};

export default ReviewComponent;
