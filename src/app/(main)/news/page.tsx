import Link from 'next/link';
import { newsData } from '@/data/news';

export default function NewsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl lg:text-5xl font-bold text-center mb-12 text-gray-800">
        Berita Terbaru
      </h1>
      <div className="max-w-4xl mx-auto space-y-8">
        {newsData.map((news) => (
          <div
            key={news.id}
            className="bg-white p-6 rounded-lg shadow-md transition-shadow hover:shadow-xl"
          >
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">
              {news.title}
            </h2>
            <p className="text-sm text-gray-500 mb-4">{news.date}</p>
            <p className="text-gray-700 leading-relaxed">{news.summary}</p>
            <Link
              href={`/news/#`}
              className="mt-4 inline-block text-blue-600 hover:underline font-medium"
            >
              Baca Selengkapnya
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
