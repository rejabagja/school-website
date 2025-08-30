import Image from 'next/image';
import { activitiesData } from '@/data/activities';
import Link from 'next/link';

export default function ActivitiesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl lg:text-5xl font-bold text-center mb-12 text-gray-800">
        Kegiatan Sekolah
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activitiesData.map((activity) => (
          <div
            key={activity.id}
            className="bg-white rounded-lg shadow-md overflow-hidden transform transition-transform hover:scale-105"
          >
            <Image
              src={activity.image}
              alt={activity.title}
              width={500}
              height={300}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <Link href={`#`}>
                <h2 className="text-2xl font-semibold mb-2 text-gray-800 hover:underline">
                  {activity.title}
                </h2>
              </Link>
              <p className="text-gray-600">{activity.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
