export default function StarsRating({ vote = 0 }) {
  const stars = Math.round(vote / 2);
  return (
    <div className="stars">
      {"★".repeat(stars)}
      {"☆".repeat(5 - stars)}
      <small>({vote})</small>
    </div>
  );
}
