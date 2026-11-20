import Image from "next/image";
import { whatsappLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-indigo-dark text-lavender">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-10">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="" width={44} height={44} className="rounded-full" />
          <span className="font-serif text-xl font-bold text-white">Belas Águas Plantas Aquáticas</span>
        </div>
        <nav className="flex flex-wrap gap-6 text-[15px]">
          <a href="https://www.instagram.com/belasaguas_paisagismo" target="_blank"
            rel="noopener noreferrer" className="hover:text-white">
            Instagram @belasaguas_paisagismo
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}