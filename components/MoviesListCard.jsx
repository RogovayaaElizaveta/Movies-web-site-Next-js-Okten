import Link from 'next/link';
import PosterPreview from './PosterPreview';
import StarsRating from './StarsRating';
import MovieInfo from './MovieInfo';

export default function MoviesListCard({ movie }){
  return (
    <article className="card">
      <Link href={`/movie/${movie.id}`}>
      
        <PosterPreview path={movie.poster_path} title={movie.title} />
      </Link>
      <div className="card-body">
        
        <h3><Link href={`/movie/${movie.id}`}>{movie.title}</Link></h3>
        <MovieInfo movie={movie} />
        <StarsRating vote={movie.vote_average} />
      </div>
    </article>
  );
}
