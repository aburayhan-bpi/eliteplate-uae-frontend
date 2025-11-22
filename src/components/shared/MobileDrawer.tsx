"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RxCross2 } from "react-icons/rx";

export default function MobileDrawer({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  // Close on ESC or outside click
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    function handleOutside(e: MouseEvent) {
      const target = e.target as HTMLElement;
      if (!target.closest(".drawer") && !target.closest(".drawer_btn")) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("keydown", handleKey);
      document.addEventListener("mousedown", handleOutside);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [open, setOpen]);

  return (
    <div
      className={`fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm transition-opacity ${
        open
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`drawer absolute right-0 top-0 h-full w-[75%] sm:w-[50%] md:w-[40%] bg-neutral-950 border-l border-neutral-800 shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-md hover:bg-neutral-800 text-white"
          >
            <RxCross2 size={26} />
          </button>
        </div>

        <nav className="px-6 py-4 flex flex-col gap-6 text-white text-lg">
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/buy" onClick={() => setOpen(false)}>
            Buy
          </Link>
          <Link href="/sell" onClick={() => setOpen(false)}>
            Sell
          </Link>
          <Link href="/vip" onClick={() => setOpen(false)}>
            VIP
          </Link>

          {/* Language & Login inside drawer for ultra-small screens */}
          <div className="mt-6 flex flex-col gap-3 text-base text-neutral-300">
            <span className="font-semibold">Language</span>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-3 py-1 bg-neutral-800 rounded-md">
                <img src="/flags/ENG.png" width={18} /> ENG
              </button>
              <button className="flex items-center gap-2 px-3 py-1 bg-neutral-800 rounded-md">
                <img src="/flags/UAE.png" width={18} /> AR
              </button>
            </div>

            <button className="mt-4 bg-gold text-black py-2 rounded-lg font-semibold">
              Login
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
