'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function HeroSlider() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    '/images/hero-1.jpg',
    '/images/hero-2.jpg',
    '/images/hero-3.jpg',
  ];

  // Efek untuk mengganti gambar setiap 5 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // 5000ms = 5 detik

    return () => clearInterval(interval); // Cleanup interval saat komponen tidak lagi digunakan
  }, [images.length]);

  return (
    <div className="relative h-[60vh] overflow-hidden">
      {/* Container untuk gambar slider */}
      {images.map((imgSrc, index) => (
        <div
          key={imgSrc}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={imgSrc}
            alt={`Hero Image ${index + 1}`}
            fill
            style={{ objectFit: 'cover' }}
            priority={index === 0} // Mengoptimalkan gambar pertama untuk loading lebih cepat
          />
        </div>
      ))}

      {/* Konten Hero yang tetap di atas slider */}
      <div className="absolute inset-0 bg-black/45 bg-opacity-50 flex items-center justify-center text-white text-center z-10">
        <div className="container mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Selamat Datang di Sekolah Maju Bersama
          </h1>
          <p className="text-xl">
            Menciptakan Generasi Penerus Bangsa yang Cerdas dan Berakhlak Mulia
          </p>
          <a
            href="/about"
            className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105"
          >
            Pelajari Lebih Lanjut
          </a>
        </div>
      </div>
    </div>
  );
}
