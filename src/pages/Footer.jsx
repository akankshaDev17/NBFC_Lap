// components/Footer.jsx
import footer_img from '../assets/footer_img.png';

export default function Footer() {
  return (
    <footer className="w-full bg-[#192b40] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:gap-12">
        {/* Corporate */}
        <div>
          <h3 className="mb-4 text-xl font-semibold text-yellow-400">Corporate</h3>
          <ul className="space-y-3 text-sm text-gray-200">
            <li><a href="/about" className="hover:text-yellow-300">About the Company</a></li>
            <li><a href="/board" className="hover:text-yellow-300">Board of Directors</a></li>
            <li><a href="/core-team" className="hover:text-yellow-300">Core Team</a></li>
            <li><a href="/chairman-message" className="hover:text-yellow-300">Chairman’s Message</a></li>
            <li><a href="/investor" className="hover:text-yellow-300">Investor Section</a></li>
            <li><a href="/csr" className="hover:text-yellow-300">CSR</a></li>
            <li><a href="/contact" className="hover:text-yellow-300">Contact Us</a></li>
            <li><a href="/customers" className="hover:text-yellow-300">Customer Stories</a></li>
            <li><a href="/career" className="hover:text-yellow-300">Career</a></li>
            <li><a href="/media" className="hover:text-yellow-300">Media</a></li>
            <li><a href="/gallery" className="hover:text-yellow-300">Gallery</a></li>
            <li><a href="/blog" className="hover:text-yellow-300">Blog</a></li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h3 className="mb-4 text-xl font-semibold text-yellow-400">Products</h3>
          <ul className="space-y-3 text-sm text-gray-200">
            <li><a href="/nbfc-finance" className="hover:text-yellow-300">NBFC Finance</a></li>
            <li><a href="/motor-insurance" className="hover:text-yellow-300">Motor Insurance</a></li>
            <li><a href="/health-insurance" className="hover:text-yellow-300">Health Insurance</a></li>
            <li><a href="/term-insurance" className="hover:text-yellow-300">Term Insurance</a></li>
            <li><a href="/bill-payments" className="hover:text-yellow-300">Bill Payments and Recharge</a></li>
            <li><a href="/prepaid-card" className="hover:text-yellow-300">Pre-paid Card</a></li>
            <li><a href="/travel-services" className="hover:text-yellow-300">Travel Services</a></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="mb-4 text-xl font-semibold text-yellow-400">Policies</h3>
          <ul className="space-y-3 text-sm text-gray-200">
            <li><a href="/policy/vigil" className="hover:text-yellow-300">Vigil Mechanism Policy</a></li>
            <li><a href="/policy/fair-practices" className="hover:text-yellow-300">Fair Practices Code</a></li>
            <li><a href="/policy/interest-rate" className="hover:text-yellow-300">Interest Rate Policy</a></li>
            <li><a href="/policy/kyc" className="hover:text-yellow-300">KYC Policy</a></li>
            <li><a href="/policy/terms-paulpay" className="hover:text-yellow-300">Terms & Conditions - PaulPay</a></li>
            <li><a href="/policy/grievance-paulpay" className="hover:text-yellow-300">Grievance Policy - PaulPay</a></li>
            <li><a href="/policy/privacy" className="hover:text-yellow-300">Privacy Policy</a></li>
            <li><a href="/policy/data-access" className="hover:text-yellow-300">Data Access Control Policy</a></li>
            <li><a href="/policy/aadhaar-dos-donts" className="hover:text-yellow-300">Do’s & Don’ts Aadhaar user Agencies</a></li>
            <li><a href="/policy/aadhaar-privacy" className="hover:text-yellow-300">Aadhaar Data Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="h-px w-full bg-white/10"></div>
      </div>

      {/* Bottom strip */}
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
        <p className="text-xs text-gray-300">
          Copyright © 2022 Paul Merchants Finance Private Limited.
        </p>
        <img
          src={footer_img}
          alt="NBFC IDA certifications"
          className="h-8 w-auto sm:h-10"
        />
        <a href="/terms" className="text-xs text-gray-300 hover:text-yellow-300">
          Terms of Use
        </a>
      </div>
    </footer>
  );
}
