import Image from "next/image";
import ChatIcon from "./ChatIcon";
import { whatsappLink } from "@/lib/site";

export default function Landscaping() {
  return (
    <section id="paisagismo" className="scroll-mt-20 bg-indigo text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
        <div className="relative h-72 overflow-hidden rounded-3xl lg:h-80">
          <Image src="/plants/alocasia.jpg" alt="Jardim com plantas aquáticas" fill
            sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-lavender">
            Paisagismo aquático e consultoria
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Projetos de lagos e jardins aquáticos, do planejamento ao plantio
          </h2>
          <p className="text-lg leading-relaxed text-lavender">
            Conte como é o seu espaço e montamos uma proposta com as plantas certas para ele.
          </p>
          <a href={whatsappLink("Olá! Gostaria de um orçamento de paisagismo aquático.")}
            target="_blank" rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-white px-7 font-bold text-indigo hover:bg-lavender">
            <ChatIcon />
            Pedir orçamento
          </a>
        </div>
      </div>
    </section>
  );
}