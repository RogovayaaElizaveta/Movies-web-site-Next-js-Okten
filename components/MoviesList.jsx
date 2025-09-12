import MoviesListCard from './MoviesListCard';
import Pagination from './Pagination';

export default function MoviesList({ movies=[], totalPages=1, page=1, genre, q }){
  if (!movies.length) return <div className="empty">No movies found</div>;
  return (
    <section>
      <div className="grid">
        {movies.map(m => <MoviesListCard key={m.id} movie={m} />)}
      </div>
      <Pagination totalPages={Math.min(totalPages,500)} currentPage={page} genre={genre} q={q} />
    </section>
  );
}
