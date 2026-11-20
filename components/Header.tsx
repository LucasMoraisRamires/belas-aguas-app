import Image from "next/image";
import Link from "next/link";
import ChatIcon from "./ChatIcon";
import { whatsappLink } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-sand bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="Belas Águas" width={48} height={48}
            className="rounded-full border border-sand" />
          <span className="font-serif text-2xl font-bold text-indigo">Belas Águas</span>
        </Link>

        <nav className="hidden gap-7 text-[15px] font-semibold text-indigo md:flex">
          <Link href="/#catalogo" className="hover:text-indigo-dark">Catálogo</Link>
          <Link href="/#paisagismo" className="hover:text-indigo-dark">Paisagismo</Link>
          <Link href="/#curso" className="hover:text-indigo-dark">Curso de Ninfeias</Link>
        </nav>

        <a href={whatsappLink("Olá! Vim pelo site da Belas Águas.")}
          target="_blank" rel="noopener noreferrer" aria-label="Fale no WhatsApp"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-indigo px-5 font-bold text-white hover:bg-indigo-dark">
          <ChatIcon />
          <span className="hidden sm:inline">Fale no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}