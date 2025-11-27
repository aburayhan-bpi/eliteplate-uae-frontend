import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray text-gray-300 pt-12 pb-6 ">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Logo + Slogan */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Image
                src="/main_logo.png"
                alt="UA EPL8 Logo"
                width={60}
                height={60}
                className="object-contain"
              />
            </div>

            <p className="text-sm leading-relaxed max-w-xs">
              Every Emirate. Every Plate. Always Premium.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-white text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/pl8-check" className="hover:text-white text-sm">
                  PL8 Check
                </Link>
              </li>
              <li>
                <Link
                  href="/number-plates/buy"
                  className="hover:text-white text-sm"
                >
                  Buy Plates
                </Link>
              </li>
              <li>
                <Link
                  href="/number-plates/sell"
                  className="hover:text-white text-sm"
                >
                  Sell Plates
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-gold font-semibold mb-3">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="hover:text-white text-sm"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-gold font-semibold mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white">+971523 456 789</li>
              <li className="hover:text-white break-all">support@uaepl8.com</li>
              <li className="hover:text-white cursor-pointer">WhatsApp</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-800"></div>

        {/* Copyright */}
        <div className="text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} UAEPL8.com. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
