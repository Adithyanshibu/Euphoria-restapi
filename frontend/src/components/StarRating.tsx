// components/StarRating.tsx

const StarRating = ({ rating = 0 }) => {
  const fullStar = "/icons/star.svg";
  const halfStar = "/icons/halfstar.svg";
  const emptyStar = "/icons/emptystar.svg";

  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<img key={i} src={fullStar} alt="star" className="w-5 h-5 inline" />);
    } else if (rating >= i - 0.5) {
      stars.push(<img key={i} src={halfStar} alt="half star" className="w-5 h-5 inline" />);
    } else {
      stars.push(<img key={i} src={emptyStar} alt="empty star" className="w-5 h-5 inline" />);
    }
  }

  return <div className="flex gap-1">{stars}</div>;
};

export default StarRating;
