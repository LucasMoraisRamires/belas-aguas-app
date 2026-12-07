// components/PlantPhoto.tsx
// Mostra a foto da planta, ou o logo da Belas Águas quando ainda não há foto.
// O elemento pai precisa ter "relative" e uma altura definida.
import Image from "next/image";

type Props = { src?: string; alt: string; sizes: string; priority?: boolean };

export default function PlantPhoto({ src, alt, sizes, priority }: Props) {
  if (!src) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-lavender">
        <Image src="/logo.png" alt={alt} width={96} height={96} className="rounded-full opacity-80" />
      </div>
    );
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />;
}