"use client";

import { useTranslation } from "@/hooks/useTranslation";
import type { MessageKey } from "@/lib/i18n/messages";
import { logout } from "@/redux/features/user/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { UserRole } from "@/types/global";
import { decodeJWT } from "@/utils/decodeJWT";
import { Icons } from "@/utils/icons";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import LanguageSwitcher from "./LanguageSwitcher";

export interface NavItem {
  label: MessageKey<"navbar">;
  href: string;
}

// const LANGUAGE_OPTIONS = [
//   { code: "ar", label: "AR", flag: "/flags/UAE.png", countryName: "UAE" },
//   { code: "en", label: "ENG", flag: "/flags/ENG.png", countryName: "US" },
// ] as const;

// const DEFAULT_MENU_ITEMS: NavItem[] = [
//   { label: "Home", href: "/" },
//   { label: "PL8 Check", href: "/pl8-check" },
//   { label: "Buy", href: "/number-plates/buy" },
//   { label: "Sell", href: "/number-plates/sell" },
//   { label: "VIP", href: "/vip" },
// ];
const USER_MENU_ITEMS: NavItem[] = [
  { label: "home", href: "/" },
  { label: "pl8_check", href: "/pl8-check" },
  { label: "buy", href: "/number-plates/buy" },
  { label: "sell", href: "/number-plates/sell" },
  { label: "vip", href: "/vip" },
];

const ADMIN_MENU_ITEMS: NavItem[] = [
  { label: "search", href: "/admin/search" },
  { label: "my_lists", href: "/admin/my-lists" },
];

export default function Navbar() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const token = useAppSelector((state) => state.auth.accessToken);
  //   console.log();

  const user = decodeJWT(token as string);

  //   const user = {
  //     id: "3",
  //     name: "Abu Rayhan",
  //     email: "user@example.com",
  //     role: "user",
  //     // role: "admin",
  //     password: "user123",
  //     avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
  //   };
  //   const user = null;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  //   const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  //   const [currentLanguage, setCurrentLanguage] = useState<"en" | "ar">("en");

  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  //   const languageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      //   if (languageRef.current && !languageRef.current.contains(target)) {
      //     setIsLanguageDropdownOpen(false);
      //   }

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

  //   const currentLanguageOption = LANGUAGE_OPTIONS.find(
  //     (opt) => opt.code === currentLanguage
  //   );

  //   const handleLanguageSelect = (lang: "en" | "ar") => {
  //     setCurrentLanguage(lang);
  //     setIsLanguageDropdownOpen(false);
  //   };

  //   const handleLoginClick = () => {
  //     setIsMenuOpen(false);
  //   };

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logout successful!");
    router.replace("/");
    setIsMenuOpen(false);
  };

  const toggleHamburgerMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  //   const toggleLanguageDropdown = () =>
  //     setIsLanguageDropdownOpen(!isLanguageDropdownOpen);

  const isPageActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    return pathname.startsWith(href) && href !== "/";
  };
  const menuItems =
    user?.role === UserRole.ADMIN ? ADMIN_MENU_ITEMS : USER_MENU_ITEMS;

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
            {menuItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span
                  className={`px-4 py-2 rounded-md font-medium cursor-pointer transition-all duration-300 ${
                    isPageActive(item.href)
                      ? " text-gold"
                      : "text-white hover:text-gray-200"
                  }`}
                >
                  {t("navbar", item.label)}
                </span>
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector */}
            <LanguageSwitcher />

            {/* Login Button (Desktop Only) */}
            {/* <Link href="/auth/login">
              <button
                // onClick={handleLoginClick}
                onClick={() => setIsMenuOpen(false)}
                className="hidden md:block px-6 py-2 bg-primary hover:bg-primary/90 text-secondary font-semibold rounded-md transition-all duration-300 text-sm hover:cursor-pointer"
              >
                Login
              </button>
            </Link> */}

            {/* if a USER logged in show this AVATAR with Link */}
            <div>
              {user && user?.role === UserRole.USER && (
                <Link
                  href="/my-lists"
                  className="bg-foreground/15 p-2 rounded-full flex items-center justify-center 
               hover:bg-foreground/25 transition"
                >
                  <Icons.LuUserRound className="w-5 h-5 text-foreground" />
                </Link>
              )}
            </div>

            {user ? (
              <button
                title="Log Out"
                onClick={handleLogout}
                className="hidden md:block px-6 py-2 bg-primary hover:bg-primary/90 text-secondary font-semibold rounded-md transition-all duration-300 text-sm hover:cursor-pointer"
              >
                {t("navbar", "logout")}
              </button>
            ) : (
              <Link href="/auth/login">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="hidden md:block px-6 py-2 bg-primary hover:bg-primary/90 text-secondary font-semibold rounded-md transition-all duration-300 text-sm hover:cursor-pointer"
                >
                  {t("navbar", "login")}
                </button>
              </Link>
            )}

            {/* Hamburger Button */}
            <button
              onClick={toggleHamburgerMenu}
              className="md:hidden p-2 rounded-md bg-gray text-foreground border border-gray transition-all duration-300 hover:border-primary active:scale-95 hover:cursor-pointer"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {/* {isMenuOpen && (
          <div
            ref={menuRef}
            className="md:hidden fixed left-0 right-0 top-20 bg-black border-b border-gray-700 shadow-lg animate-in slide-in-from-top-3 fade-in duration-300 origin-top"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-1 ">
              {DEFAULT_MENU_ITEMS.map((item, index) => (
                <Link key={item.href} href={item.href}>
                  <span
                    className={`block px-4 py-3 my-0.5 rounded-md font-medium cursor-pointer transition-all duration-300 ${
                      isPageActive(item.href)
                        ? "bg-primary/20 text-foreground border-l-1 border-primary"
                        : "text-foreground/70 hover:text-foreground hover:bg-primary/20"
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
                {user ? (
                  <button
                    //   onClick={handleLoginClick}
                    title="Log Out"
                    onClick={handleLogout}
                    //   onClick={() => setIsMenuOpen(false)}
                    className="w-full px-4 py-3 bg-primary hover:bg-primary/90 text-black font-semibold rounded-md transition-all duration-200 text-sm  flex items-center justify-center gap-2 mt-2 hover:cursor-pointer"
                  >
                    <Icons.LogOut size={18} />
                    Logout
                  </button>
                ) : (
                  <Link href="/auth/login">
                    <button
                      title="Log In"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full px-4 py-3 bg-primary hover:bg-primary/90 text-black font-semibold rounded-md transition-all duration-200 text-sm  flex items-center justify-center gap-2 mt-2 hover:cursor-pointer"
                    >
                      <Icons.LogIn size={18} />
                      Login
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )} */}
        {isMenuOpen && (
          <div
            ref={menuRef}
            className="
      md:hidden 
      fixed left-0 right-0 top-20 
      bg-black border-b border-gray-700 shadow-lg
      animate-in slide-in-from-top-3 fade-in duration-300 origin-top
      max-h-[70vh] overflow-y-auto
    "
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-1">
              {menuItems.map((item, index) => (
                <Link key={item.href} href={item.href}>
                  <span
                    className={`block px-4 py-3 my-0.5 rounded-md font-medium cursor-pointer transition-all duration-300 ${
                      isPageActive(item.href)
                        ? "bg-primary/20 text-foreground border-l-1 border-primary"
                        : "text-foreground/70 hover:text-foreground hover:bg-primary/20"
                    }`}
                    style={{
                      animation: `slideDown 0.3s ease-out ${
                        index * 0.08
                      }s both`,
                    }}
                  >
                    {t("navbar", item.label)}
                  </span>
                </Link>
              ))}

              <div
                style={{
                  animation: `slideDown 0.3s ease-out ${
                    menuItems.length * 0.08
                  }s both`,
                }}
              >
                {user ? (
                  <button
                    title="Log Out"
                    onClick={handleLogout}
                    className="w-full px-4 py-3 bg-primary hover:bg-primary/90 
            text-black font-semibold rounded-md transition-all duration-200 
            text-sm flex items-center justify-center gap-2 mt-2 hover:cursor-pointer"
                  >
                    <Icons.LogOut size={18} />
                    {t("navbar", "logout")}
                  </button>
                ) : (
                  <Link href="/auth/login">
                    <button
                      title="Log In"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full px-4 py-3 bg-primary hover:bg-primary/90 
              text-black font-semibold rounded-md transition-all duration-200 
              text-sm flex items-center justify-center gap-2 mt-2 hover:cursor-pointer"
                    >
                      <Icons.LogIn size={18} />
                      {t("navbar", "login")}
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
