import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Bagian 1: Logo dan Deskripsi */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-xl">🏫</span>
              <span className="text-xl font-bold">Sekolah Maju Bersama</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Menciptakan generasi penerus bangsa yang cerdas, berakhlak mulia,
              dan siap menghadapi tantangan global.
            </p>
          </div>

          {/* Bagian 2: Tautan Cepat */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-200">
              Tautan Cepat
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/activities"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Kegiatan
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Berita Terbaru
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Bagian 3: Informasi Kontak */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-200">Kontak</h3>
            <address className="not-italic space-y-2 text-gray-400">
              <p>📍 Jl. Pendidikan No. 123, Kota Harapan</p>
              <p>📞 (021) 1234 5678</p>
              <p>📧 info@sekolahmajubersama.sch.id</p>
            </address>
          </div>

          {/* Bagian 4: Media Sosial */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-200">
              Ikuti Kami
            </h3>
            <div className="flex space-x-4">
              {/* Tambahkan ikon media sosial dari perpustakaan seperti Heroicons atau Font Awesome */}
              <Link href="#">
                <Facebook className="size-5" />
              </Link>
              <Link href="#">
                <Instagram className="size-5" />
              </Link>
              <Link href="#">
                <Twitter className="size-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Garis pemisah dan Hak Cipta */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; {currentYear} Sekolah Maju Bersama. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
