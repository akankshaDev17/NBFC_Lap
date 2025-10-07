// components/Header.jsx
import { useState } from 'react';
import PaulFinlogo from '../assets/PaulFinlogo.png';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="w-full border-b border-gray-200 bg-gray-50">
        <div className="mx-auto flex max-w-6xl items-center justify-end px-4 py-2">
          <nav className="hidden gap-8 text-sm font-medium text-gray-700 sm:flex">
            <a href="/get-loan" className="hover:text-indigo-800">Get Loan</a>
            <a href="/contact" className="hover:text-indigo-800">Contact Us</a>
          </nav>
        </div>
      </div>

      {/* Main header */}
      <div className="w-full bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          {/* Logo */}
          <a href="/" className="shrink-0">
            <img
              src={PaulFinlogo}
              alt="Paul Merchants Finance"
              className="h-12 w-auto sm:h-14"
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-10 md:flex">
            <a href="/about" className="text-base font-medium text-gray-800 hover:text-indigo-800">
              About Us
            </a>
            <a href="/products" className="text-base font-medium text-gray-800 hover:text-indigo-800">
              Products
            </a>
          </nav>

          {/* Phone button */}
          <a
            href="tel:18001371333"
            className="hidden rounded-md bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 md:inline-block"
          >
            1800 137 1333
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex items-center justify-center rounded md:hidden"
            aria-label="Toggle Menu"
          >
            <span className="block h-0.5 w-6 bg-gray-900"></span>
            <span className="mt-1 block h-0.5 w-6 bg-gray-900"></span>
            <span className="mt-1 block h-0.5 w-6 bg-gray-900"></span>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden ${open ? 'block' : 'hidden'} border-t border-gray-200 bg-white`}
        >
          <div className="mx-auto max-w-6xl px-4 py-3">
            <nav className="flex flex-col gap-3">
              <a href="/about" className="py-2 text-base font-medium text-gray-800 hover:text-indigo-800">
                About Us
              </a>
              <a href="/products" className="py-2 text-base font-medium text-gray-800 hover:text-indigo-800">
                Products
              </a>
              <a
                href="tel:18001371333"
                className="mt-2 inline-block rounded-md bg-indigo-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
              >
                1800 137 1333
              </a>
              <div className="mt-2 flex gap-8 text-sm font-medium text-gray-700">
                <a href="/get-loan" className="hover:text-indigo-800">Get Loan</a>
                <a href="/contact" className="hover:text-indigo-800">Contact Us</a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
