"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navigation = [
  { href: "#about", label: "ABOUT" },
  { href: "#works", label: "WORKS" },
  { href: "#skills", label: "SKILLS" },
  { href: "#contact", label: "CONTACT" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setIsOpen(false);
    window.addEventListener("resize", closeMenu);
    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-[52px] border-b border-black/20 bg-white shadow-[0_2px_3px_rgba(0,0,0,0.22)] lg:h-[50px] lg:shadow-none">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-8 lg:px-10">
        <a href="#top" aria-label="ページ先頭へ戻る" className="block">
          <Image src="/images/logo-wt.png" alt="WT" width={45} height={26} priority className="h-auto w-[45px]" />
        </a>
        <nav className="hidden h-full items-center gap-10 font-[Arial,Helvetica,sans-serif] lg:flex" aria-label="メインナビゲーション">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className={`px-1.5 py-1 text-[16px] font-bold leading-none transition-opacity hover:opacity-60 ${item.href === "#contact" ? "bg-black px-6 text-white" : ""}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="grid size-11 place-items-center lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
        >
          <span className="flex w-8 flex-col gap-1.5" aria-hidden="true">
            <span className="h-1 w-full bg-[#303030]" />
            <span className="h-1 w-full bg-[#303030]" />
            <span className="h-1 w-full bg-[#303030]" />
          </span>
        </button>
      </div>
      {isOpen && (
        <nav id="mobile-navigation" className="absolute top-full w-full border-b border-black/10 bg-white px-8 py-5 shadow-md lg:hidden" aria-label="モバイルナビゲーション">
          <ul className="grid gap-4">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setIsOpen(false)} className="block text-sm font-bold tracking-[0.1em]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
