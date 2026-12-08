import ChatIcon from "./ChatIcon";
import { whatsappLink } from "@/lib/site";

export default function Course() {
  return (
    <section id="curso" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
      <div className="flex flex-col gap-8 rounded-3xl border border-sand bg-white p-8 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-violet">Curso</p>
          <h2 className="font-serif text-4xl font-semibold text-indigo">
            Curso de Cultivo de Ninfeias
          </h2>
          <p className="text-lg leading-relaxed text-muted">
            Aprenda tudo sobre ninfeias: história e simbologia, características das plantas,
            diferenças entre as espécies, como plantar e cuidar para ter plantas sempre
            saudáveis e floridas.
          </p>
        </div>
        <a href={whatsappLink("Olá! Quero saber mais sobre o Curso de Cultivo de Ninfeias.")}
          target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-violet px-7 font-bold text-white hover:bg-indigo">
          <ChatIcon />
          Quero me inscrever
        </a>
      </div>
    </section>
  );
}