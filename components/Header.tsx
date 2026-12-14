import Image from "next/image";
import Link from "next/link";
import ChatIcon from "./ChatIcon";
import CartButton from "./CartButton";
import MobileMenu from "./MobileMenu";
import { NAV_LINKS, whatsappLink } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-sand bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
     <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="Belas Águas" width={80} height={80} priority
            className="h-14 w-14 rounded-full border border-sand md:h-16 md:w-16" />
          <span className="font-serif text-2xl font-bold text-indigo md:text-3xl">Belas Águas</span>
        </Link>

        {/* Desktop menu: hidden on phones, shown from tablet width (md) up */}
        <nav className="hidden gap-7 text-[15px] font-semibold text-indigo md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-indigo-dark">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <a href={whatsappLink("Olá! Vim pelo site da Belas Águas.")}
            target="_blank" rel="noopener noreferrer" aria-label="Fale no WhatsApp"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-indigo px-4 font-bold text-white hover:bg-indigo-dark sm:px-5">
            <ChatIcon />
            <span className="hidden sm:inline">Fale no WhatsApp</span>
          </a>
          <CartButton />
          {/* Phone menu: only shown below tablet width */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
