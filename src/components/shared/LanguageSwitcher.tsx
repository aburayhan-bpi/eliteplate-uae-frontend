"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { useTranslation } from "@/hooks/useTranslation";
import type { Locale } from "@/lib/i18n/config";

const FLAGS: Record<Locale, { src: string; label: string }> = {
  "en-US": { src: "/flags/ENG.png", label: "ENG" },
  "ar-AE": { src: "/flags/UAE.png", label: "AR" },
};

export default function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const current = FLAGS[locale];

  const handleSelect = (next: Locale) => {
    setLocale(next);
    setOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center gap-2 bg-[#1a1a1a] border border-[#333] px-3 py-2 rounded-md text-white text-xs sm:text-sm"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <Image
          src={current.src}
          alt={current.label}
          width={20}
          height={20}
          className="rounded-sm"
        />
        <span className="hidden sm:inline">{current.label}</span>
        <FiChevronDown className="text-xs" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-32 bg-[#111] border border-[#333] rounded-md p-2 shadow-lg z-50">
          {(Object.keys(FLAGS) as Locale[]).map((code) => {
            const flag = FLAGS[code];
            const active = code === locale;

            return (
              <button
                key={code}
                type="button"
                onClick={() => handleSelect(code)}
                className={`flex items-center gap-2 text-white w-full px-2 py-2 rounded text-xs sm:text-sm ${
                  active ? "bg-[#222]" : "hover:bg-[#222]"
                }`}
              >
                <Image
                  src={flag.src}
                  width={20}
                  height={20}
                  alt={flag.label}
                  className="rounded-sm"
                />
                {flag.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
