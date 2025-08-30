import Image from 'next/image';
import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import CardList from '@/components/CardList';
import { newsData } from '@/data/news';
import { activitiesData } from '@/data/activities';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSlider />

      {/* About Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-8">
            Tentang Kami
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <Image
                src="/images/school-building.jpg"
                alt="Sekolah Maju Bersama"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="md:w-1/2">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Sekolah Maju Bersama berdedikasi untuk memberikan pendidikan
                berkualitas tinggi yang menumbuhkan potensi setiap siswa. Kami
                percaya bahwa setiap anak memiliki bakat unik yang harus
                dikembangkan...
              </p>
              <Link
                href="/about"
                className="text-blue-600 hover:underline font-semibold"
              >
                Selengkapnya →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <CardList
        title="Kegiatan Unggulan"
        data={activitiesData.slice(0, 3)} // Hanya menampilkan 3 item pertama
        basePath="activities"
      />

      {/* News Section */}
      <CardList
        title="Berita Terbaru"
        data={newsData.slice(0, 3)} // Hanya menampilkan 3 item pertama
        basePath="news"
      />
    </>
  );
}
