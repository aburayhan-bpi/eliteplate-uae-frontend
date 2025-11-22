"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      )
        setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center gap-2 bg-[#1a1a1a] border border-[#333] px-3 py-2 rounded-md text-white"
        onClick={() => setOpen((prev) => !prev)}
      >
        <Image
          src="/flags/ENG.png"
          alt="ENG"
          width={20}
          height={20}
          className="rounded-sm"
        />
        ENG
        <FiChevronDown />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-32 bg-[#111] border border-[#333] rounded-md p-2 shadow-lg">
          <button className="flex items-center gap-2 text-white w-full px-2 py-2 hover:bg-[#222] rounded">
            <Image src="/flags/ENG.png" width={20} height={20} alt="ENG" />
            ENG
          </button>

          <button className="flex items-center gap-2 text-white w-full px-2 py-2 hover:bg-[#222] rounded">
            <Image src="/flags/UAE.png" width={20} height={20} alt="AR" />
            AR
          </button>
        </div>
      )}
    </div>
  );
}
