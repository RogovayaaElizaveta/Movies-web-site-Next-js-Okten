export default function SearchBar({ initialQuery = '' }) {
  return (
    <form action="/movies" method="get" className="search-form">
      <input
        type="text"
        name="q"
        defaultValue={initialQuery}
        placeholder="Search..."
      />
      <button type="submit">Search</button>
    </form>
  );
}

