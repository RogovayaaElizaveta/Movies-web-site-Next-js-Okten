export default function MovieInfo({ movie }){
  return (
    <div className="movie-info">
      <div className="meta">
        <span className="badge">{movie.release_date?.slice(0,4)}</span>
        <span className="badge">{movie.original_language}</span>
      </div>
      <p className="overview">{movie.overview?.slice(0,140)}</p>
    </div>
  );
}
