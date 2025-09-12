import Link from 'next/link';
import UserInfo from './UserInfo';
import SearchBar from './SearchBar';

export default function Header({ genres = [] }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/movies"><h2 className="logo">The Movies</h2></Link>
        <nav className="genres">
          {genres.slice(0,8).map(g => (
            <Link key={g.id} href={`/movies?genre=${g.id}`}>{g.name}</Link>
          ))}
        </nav>
        <SearchBar />
        <UserInfo />
      </div>
    </header>
  );
}
