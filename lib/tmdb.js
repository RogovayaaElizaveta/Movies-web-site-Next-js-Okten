const BASE = 'https://api.themoviedb.org/3';
const KEY = process.env.TMDB_API_KEY;

if (!KEY) {
  console.warn('TMDB_API_KEY not set. Add it to .env.local');
}

async function fetchTMDB(path, params = {}) {
  const url = new URL(BASE + path);
  if (KEY) url.searchParams.set('api_key', KEY);
  Object.entries(params).forEach(([k,v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v);
  });
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('TMDB fetch failed: ' + res.status);
  return res.json();
}

export async function getGenres() {
  return fetchTMDB('/genre/movie/list', { language: 'uk-UA' });
}

export async function getMovies({ page = 1, with_genres, query } = {}) {
  if (query) {
    return fetchTMDB('/search/movie', { page, query, language: 'uk-UA', include_adult: 'false' });
  }
  return fetchTMDB('/discover/movie', { page, with_genres, sort_by: 'popularity.desc', language: 'uk-UA' });
}

export async function getMovieById(id) {
  return fetchTMDB(`/movie/${id}`, { language: 'uk-UA', append_to_response: 'credits' });
}
