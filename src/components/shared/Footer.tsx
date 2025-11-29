import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";

const Footer = () => {
  const { t } = useTranslation();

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
              {t("home", "hero_title")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-semibold mb-3">
              {t("footer", "quick_links")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-white text-sm">
                  {t("footer", "home")}
                </Link>
              </li>
              <li>
                <Link href="/pl8-check" className="hover:text-white text-sm">
                  {t("footer", "pl8_check")}
                </Link>
              </li>
              <li>
                <Link
                  href="/number-plates/buy"
                  className="hover:text-white text-sm"
                >
                  {t("footer", "buy_plates")}
                </Link>
              </li>
              <li>
                <Link
                  href="/number-plates/sell"
                  className="hover:text-white text-sm"
                >
                  {t("footer", "sell_plates")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-gold font-semibold mb-3">
              {t("footer", "company")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white text-sm"
                >
                  {t("footer", "privacy_policy")}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="hover:text-white text-sm"
                >
                  {t("footer", "terms_of_service")}
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white text-sm">
                  {t("footer", "contact_us")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-gold font-semibold mb-3">
              {t("footer", "support")}
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white">+971523 456 789</li>
              <li className="hover:text-white break-all">support@uaepl8.com</li>
              <li className="hover:text-white cursor-pointer">
                {t("footer", "whatsapp")}
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-800"></div>

        {/* Copyright */}
        <div className="text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} UAEPL8.com. {t("footer", "all_rights_reserved")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
