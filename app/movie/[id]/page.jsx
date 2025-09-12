import Header from '../../../components/Header';
import { getMovieById } from '../../../lib/tmdb';

export default async function MovieDetail({ params }) {
  const movie = await getMovieById(params.id);
  return (
    <main>
      <Header />
      <div className="container detail">
        <h1>{movie.title}</h1>
        <p><strong>Release:</strong> {movie.release_date}</p>
        <p>{movie.overview}</p>
        <p><strong>Genres:</strong> {movie.genres?.map(g=>g.name).join(', ')}</p>
        <p><strong>Runtime:</strong> {movie.runtime} min</p>
      </div>
    </main>
  );
}
