import Link from 'next/link';

export default function Pagination({ totalPages = 1, currentPage = 1, genre, q }) {
  const prev = currentPage > 1 ? currentPage - 1 : null;
  const next = currentPage < totalPages ? currentPage + 1 : null;
//
//const makeHref = (page) => {
//    const params = new URLSearchParams();
//   if()   set
//   if (genre) params.set('genre', genre);
//   if (q) params.set('q', q);
//    return '/movies?' + params.toString();
// };
//
//
///це не правильно ,не правтльна логіка 
//
//
  const makeHref = (page) => {
    const params = new URLSearchParams();
    if (page) params.set('page', page);
    if (genre) params.set('genre', genre);
    if (q) params.set('q', q);
    return '/movies?' + params.toString();
  };

  return (
    <div className="pagination">
      
      {prev ? <Link href={makeHref(prev)}>Prev</Link> : <span className="disabled">Prev</span>}
      <span>Page {currentPage} / {totalPages}</span>
      {next ? <Link href={makeHref(next)}>Next</Link> : <span className="disabled">Next</span>}
    </div>
  );
}

