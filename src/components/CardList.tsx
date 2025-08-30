import Link from 'next/link';
import Card from './Card';

interface CardListProps {
  title: string;
  data: Array<any>; // Menerima array data apa pun
  basePath: string;
}

export default function CardList({ title, data, basePath }: CardListProps) {
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-4xl font-bold text-center mb-12">{title}</h2>
      <Link
        href={`/${basePath}`}
        className="text-blue-600 hover:underline font-semibold block mb-8 text-right"
      >
        Selengkapnya →
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((item) => (
          <Card
            key={item.id}
            id={item.id}
            title={item.title}
            summary={item.summary}
            description={item.description}
            image={item.image}
            link={`#`}
          />
        ))}
      </div>
    </section>
  );
}
