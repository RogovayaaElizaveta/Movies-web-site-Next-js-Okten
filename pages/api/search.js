export default async function handler(req, res) {
  const { q, page = 1 } = req.query;
  const KEY = process.env.TMDB_API_KEY;
  if (!KEY) return res.status(500).json({ error: 'TMDB_API_KEY not set' });
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${KEY}&query=${encodeURIComponent(q)}&page=${page}&language=uk-UA`;
  const r = await fetch(url);
  const data = await r.json();
  res.status(r.status).json(data);
}
