import Header from '../../components/Header';
import MoviesList from '../../components/MoviesList';
import { getMovies, getGenres } from '../../lib/tmdb';

export default async function MoviesPage({ searchParams }) {
    // Паршу параметри пошуку з URL
  const page = parseInt(searchParams.page || '1', 10);
  const genre = searchParams.genre || undefined;
  const q = searchParams.q || undefined;
 //  роблю запити  на фільми та жанри  та інш (для економії  свого ж часу)
  const [moviesRes, genresRes] = await Promise.all([
    getMovies({ page, with_genres: genre, query: q }),
    getGenres()
  ]);

  const movies = moviesRes.results || [];
  const genres = genresRes.genres || [];

  return (
    <main>
        {/* Header з переданим списком жанрів */}
      <Header genres={genres} />
      <div className="container">
        <MoviesList movies={movies} totalPages={moviesRes.total_pages || 1} page={page} genre={genre} q={q} />
      </div>
    </main>
  );
}
