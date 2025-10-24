// components/Header.jsx
import { useState } from 'react';
import PaulFinlogo from '../assets/PaulFinlogo.png';
import h1 from '../assets/h1.png';
import h2 from '../assets/h2.png';
import h3 from '../assets/h3.png';
import h4 from '../assets/h4.png';

const products = [
  { id: 1, name: 'NBFC Finance', icon: h1, href: '/products/nbfc-finance' },
  { id: 2, name: 'Insurance', icon: h2, href: '/products/insurance' },
  { id: 3, name: 'Travel Services', icon: h3, href: '/products/travel-services' },
  { id: 4, name: 'PaulPay', icon: h4, href: '/products/paulpay' }
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <header className="w-full" style={{ fontFamily: 'Roboto, sans-serif' }}>
      {/* Top bar */}
      <div className="w-full border-b border-gray-200 bg-gray-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
          {/* Contact Us on left side */}
          <a
            href="/contact"
            className="text-sm font-medium text-gray-700 hover:text-indigo-800"
            style={{ fontFamily: 'Roboto, sans-serif' }}
          >
            Contact Us
          </a>

          {/* Right side top bar (Get Loan only) */}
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

          {/* Desktop nav + phone number */}
          <div className="hidden md:flex items-center gap-10">
            {/* About Us + Products */}
            <nav className="flex items-center gap-10">
              <a
                href="/about"
                className="text-base font-medium text-gray-800 hover:text-indigo-800"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                About Us
              </a>

              {/* Products dropdown (no arrow) */}
              <div
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <button
                  className="text-base font-medium text-gray-800 hover:text-indigo-800"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Products
                </button>

                {productsOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-max bg-white rounded-lg shadow-xl border border-gray-100 py-3 z-50">
                    <div className="grid grid-cols-4 gap-4 px-4">
                      {products.map((product) => (
                        <a
                          key={product.id}
                          href={product.href}
                          className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 transition-colors group min-w-[140px]"
                        >
                          <div className="w-12 h-12 flex items-center justify-center">
                            <img
                              src={product.icon}
                              alt={product.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <span
                            className="text-sm font-medium text-gray-700 group-hover:text-indigo-800 text-center whitespace-nowrap"
                            style={{ fontFamily: 'Roboto, sans-serif' }}
                          >
                            {product.name}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* Phone button on the right */}
            <a
              href="tel:18001371333"
              className="rounded-md bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-yellow-400"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              1800 137 1333
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex flex-col gap-1 items-center justify-center rounded md:hidden p-2"
            aria-label="Toggle Menu"
          >
            <span className="block h-0.5 w-6 bg-gray-900"></span>
            <span className="block h-0.5 w-6 bg-gray-900"></span>
            <span className="block h-0.5 w-6 bg-gray-900"></span>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden ${mobileOpen ? 'block' : 'hidden'} border-t border-gray-200 bg-white`}
        >
          <div className="mx-auto max-w-6xl px-4 py-3">
            <nav className="flex flex-col gap-3">
              <a
                href="/contact"
                className="py-2 text-base font-medium text-gray-800 hover:text-indigo-800"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Contact Us
              </a>

              <a
                href="/about"
                className="py-2 text-base font-medium text-gray-800 hover:text-indigo-800"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                About Us
              </a>

              {/* Mobile products section */}
              <div className="py-2">
                <button
                  onClick={() => setProductsOpen(!productsOpen)}
                  className="flex items-center justify-between w-full text-base font-medium text-gray-800 hover:text-indigo-800"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Products
                </button>

                {productsOpen && (
                  <div className="mt-2 ml-4 grid grid-cols-2 gap-3">
                    {products.map((product) => (
                      <a
                        key={product.id}
                        href={product.href}
                        className="flex flex-col items-center gap-2 p-3 rounded-lg bg-gray-50 hover:bg-gray-100"
                      >
                        <img
                          src={product.icon}
                          alt={product.name}
                          className="w-10 h-10 object-contain"
                        />
                        <span
                          className="text-xs font-medium text-gray-700 text-center"
                          style={{ fontFamily: 'Roboto, sans-serif' }}
                        >
                          {product.name}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="tel:18001371333"
                className="mt-2 inline-block rounded-md bg-indigo-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                1800 137 1333
              </a>

              <div className="mt-2 flex gap-8 text-sm font-medium text-gray-700">
                <a href="/get-loan" className="hover:text-indigo-800" style={{ fontFamily: 'Roboto, sans-serif' }}>
                  Get Loan
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
