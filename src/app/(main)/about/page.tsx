export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-5xl font-bold text-center mb-8 text-gray-800">
        Tentang Kami
      </h1>
      <div className="max-w-4xl mx-auto space-y-8">
        <section>
          <h2 className="text-3xl font-semibold mb-4 text-gray-700">
            Visi & Misi
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Visi kami adalah menjadi sekolah unggulan yang menghasilkan lulusan
            berprestasi, berkarakter mulia, dan berwawasan global. Misi kami
            adalah menyediakan lingkungan belajar yang inspiratif, menumbuhkan
            kreativitas, dan membimbing siswa untuk mencapai potensi penuh
            mereka.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-semibold mb-4 text-gray-700">
            Sejarah Sekolah
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Sekolah Maju Bersama didirikan pada tahun 1995 dengan semangat untuk
            memberikan pendidikan berkualitas tinggi bagi generasi masa depan.
            Dimulai dari sebuah bangunan sederhana, kini kami telah berkembang
            menjadi institusi pendidikan yang modern dan diakui secara nasional.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-semibold mb-4 text-gray-700">
            Fasilitas Unggulan
          </h2>
          <ul className="list-disc list-inside text-lg text-gray-600 space-y-2">
            <li>Laboratorium Sains dan Komputer yang lengkap</li>
            <li>Perpustakaan modern dengan koleksi digital</li>
            <li>Lapangan olahraga multifungsi</li>
            <li>Ruang seni dan musik yang representatif</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
