import Image from 'next/image';
import Link from 'next/link';

interface CardProps {
  id: number;
  title: string;
  summary?: string; // summary bersifat opsional
  description?: string; // description bersifat opsional
  image: string;
  link: string;
}

export default function Card({
  id,
  title,
  summary,
  description,
  image,
  link,
}: CardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform transform hover:scale-105">
      <Image
        src={image}
        alt={title}
        width={500}
        height={300}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        {summary && <p className="text-gray-600 text-sm mb-4">{summary}</p>}
        {description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {description}
          </p>
        )}
        <Link href={link} className="text-blue-600 hover:underline font-medium">
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}
