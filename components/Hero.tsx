import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
<section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 lg:grid-cols-2 lg:pb-24">      <div className="flex flex-col gap-5">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-violet">
          Viveiro de plantas aquáticas
        </p>
        <h1 className="font-serif text-5xl font-semibold leading-[1.05] text-indigo md:text-6xl">
          Ninfeias, flutuantes e palustres para o seu lago e jardim
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-muted">
          Plantas cultivadas no nosso viveiro e enviadas com cuidado. Escolha no catálogo e
          finalize o pedido pelo WhatsApp.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Link href="#catalogo"
            className="inline-flex min-h-12 items-center rounded-full bg-indigo px-7 font-bold text-white hover:bg-indigo-dark">
            Ver catálogo
          </Link>
          <Link href="#paisagismo"
            className="inline-flex min-h-12 items-center rounded-full border-2 border-indigo px-7 font-bold text-indigo hover:bg-lavender">
            Projetos de paisagismo
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="relative row-span-2 h-[300px] overflow-hidden rounded-3xl lg:h-[440px]">
          <Image src="/plants/ninfeia-branca.jpg" alt="Ninfeias brancas em flor" fill priority
            sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
        </div>
        <div className="relative h-[142px] overflow-hidden rounded-3xl lg:h-[212px]">
          <Image src="/plants/ninfeia-roxa.jpg" alt="Ninfeia roxa entre plantas flutuantes" fill
            sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
        </div>
        <div className="relative h-[142px] overflow-hidden rounded-3xl lg:h-[212px]">
          <Image src="/plants/colocasia-negra.jpg" alt="Lago com colocasias" fill
            sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}