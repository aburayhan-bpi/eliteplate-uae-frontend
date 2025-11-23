"use client";

import { ChevronDown, LogOut, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export interface NavItem {
  label: string;
  href: string;
}

const LANGUAGE_OPTIONS = [
  { code: "ar", label: "AR", flag: "/flags/UAE.png", countryName: "UAE" },
  { code: "en", label: "ENG", flag: "/flags/ENG.png", countryName: "US" },
] as const;

const DEFAULT_MENU_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "PL8 Check", href: "/pl8-check" },
  { label: "Buy", href: "/number-plates/buy" },
  { label: "Sell", href: "/number-plates/sell" },
  { label: "VIP", href: "/vip" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<"en" | "ar">("en");

  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (languageRef.current && !languageRef.current.contains(target)) {
        setIsLanguageDropdownOpen(false);
      }

      if (menuRef.current && !menuRef.current.contains(target)) {
        const isHamburgerButton = (target as Element).closest(
          "button[aria-expanded]"
        );
        if (!isHamburgerButton) {
          setIsMenuOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentLanguageOption = LANGUAGE_OPTIONS.find(
    (opt) => opt.code === currentLanguage
  );

  const handleLanguageSelect = (lang: "en" | "ar") => {
    setCurrentLanguage(lang);
    setIsLanguageDropdownOpen(false);
  };

  //   const handleLoginClick = () => {
  //     setIsMenuOpen(false);
  //   };

  const toggleHamburgerMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleLanguageDropdown = () =>
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);

  const isPageActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    return pathname.startsWith(href) && href !== "/";
  };

  return (
    <nav className="fixed left-0 right-0 w-full top-0 z-40 bg-black border-b text-white shadow-lg">
      <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <Image src="/main_logo.png" alt="Logo" width={80} height={80} />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {DEFAULT_MENU_ITEMS.map((item) => (
              <Link key={item.href} href={item.href}>
                <span
                  className={`px-4 py-2 rounded-md font-medium cursor-pointer transition-all duration-300 ${
                    isPageActive(item.href)
                      ? " text-gold"
                      : "text-white hover:text-gray-200"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector */}
            <div ref={languageRef} className="relative">
              <button
                onClick={toggleLanguageDropdown}
                className="flex items-center gap-2 px-3 py-2  text-white text-sm font-medium transition-all duration-300  active:scale-95"
                aria-expanded={isLanguageDropdownOpen}
              >
                <Image
                  src={currentLanguageOption?.flag || ""}
                  alt={currentLanguageOption?.label || ""}
                  width={30}
                  height={30}
                  className=""
                />

                <span className="hidden sm:inline">
                  {currentLanguageOption?.label}
                </span>

                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    isLanguageDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isLanguageDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-gray-900 border border-gray-700 rounded-lg shadow-2xl shadow-black/50 z-50 overflow-hidden">
                  {LANGUAGE_OPTIONS.map((option, idx) => {
                    const isActive = option.code === currentLanguage;

                    return (
                      <button
                        key={option.code}
                        onClick={() => handleLanguageSelect(option.code)}
                        className={`w-full px-4 py-3 text-left flex items-center gap-3 transition-all duration-200 ${
                          idx !== LANGUAGE_OPTIONS.length - 1
                            ? "border-b border-gray-800"
                            : ""
                        } ${
                          isActive
                            ? "bg-gray-800 text-yellow-400"
                            : "text-white"
                        }`}
                      >
                        <Image
                          src={option.flag}
                          width={20}
                          height={20}
                          alt={option.label}
                          className="rounded-sm"
                        />

                        <div className="flex-1">
                          <div className="font-semibold text-sm">
                            {option.label}
                          </div>
                          <div className="text-xs text-gray-500">
                            {option.countryName}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Login Button (Desktop Only) */}
            <Link href="/auth/login">
              <button
                // onClick={handleLoginClick}
                onClick={() => setIsMenuOpen(false)}
                className="hidden md:block px-6 py-2 bg-primary hover:bg-primary/90 text-secondary font-semibold rounded-md transition-all duration-300 text-sm hover:cursor-pointer"
              >
                Login
              </button>
            </Link>

            {/* Hamburger Button */}
            <button
              onClick={toggleHamburgerMenu}
              className="md:hidden p-2 rounded-md bg-gray-900 text-white border border-gray-700 transition-all duration-300 hover:border-yellow-400 hover:bg-gray-800 active:scale-95"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            ref={menuRef}
            className="md:hidden fixed left-0 right-0 top-20 bg-black border-b border-gray-700 shadow-lg animate-in slide-in-from-top-3 fade-in duration-300 origin-top"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-1">
              {DEFAULT_MENU_ITEMS.map((item, index) => (
                <Link key={item.href} href={item.href}>
                  <span
                    className={`block px-4 py-3 rounded-md font-medium cursor-pointer transition-all duration-300 ${
                      isPageActive(item.href)
                        ? "bg-gray-800 text-white border-l-1 border-primary"
                        : "text-gray-300 hover:text-white hover:bg-gray-800"
                    }`}
                    style={{
                      animation: `slideDown 0.3s ease-out ${
                        index * 0.08
                      }s both`,
                    }}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}

              <div
                style={{
                  animation: `slideDown 0.3s ease-out ${
                    DEFAULT_MENU_ITEMS.length * 0.08
                  }s both`,
                }}
              >
                <Link href="/auth/login">
                  <button
                    //   onClick={handleLoginClick}
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full px-4 py-3 bg-yellow-400 text-black font-semibold rounded-md transition-all duration-300 text-sm hover:bg-yellow-500 hover:shadow-lg hover:shadow-yellow-400/50 active:scale-95 flex items-center justify-center gap-2 mt-2"
                  >
                    <LogOut size={18} />
                    Login
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
