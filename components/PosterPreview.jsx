import Image from 'next/image';
const BASE = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p/w500';

export default function PosterPreview({ path, title }){
  if (!path) return <div className="poster placeholder">{title}</div>;
  return (
    <div className="poster">
      
      <Image src={BASE + path} alt={title} width={300} height={450} />
    </div>
  );
}
