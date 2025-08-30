'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { name: 'Beranda', href: '/' },
    { name: 'Tentang Kami', href: '/about' },
    { name: 'Kegiatan', href: '/activities' },
    { name: 'Berita', href: '/news' },
    { name: 'Kontak', href: '/contact' },
  ];

  return (
    <nav className="bg-white shadow-lg p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-800">
          🏫 Sekolah Maju Bersama
        </Link>

        {/* Hamburger Menu Button for Mobile */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-800 focus:outline-none"
        >
          {/* SVG for a simple hamburger icon */}
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-4">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={`hover:text-blue-600 transition-colors ${
                  pathname === item.href ? 'text-blue-600 font-bold' : ''
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Menu (conditionally rendered) */}
      {isMenuOpen && (
        <ul className="md:hidden flex flex-col items-center mt-4 space-y-2">
          {menuItems.map((item) => (
            <li key={item.name} className="w-full text-center">
              <Link
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 hover:bg-gray-100 ${
                  pathname === item.href
                    ? 'text-blue-600 font-bold bg-gray-100'
                    : ''
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
