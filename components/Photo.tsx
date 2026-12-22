"use client";
import { useTr } from "@/components/langue";
import Image from "next/image";
export default function Photo({ src, alt, className = "", priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const tr = useTr();
  return (
    <div className={`relative overflow-hidden bg-marine/8 ${className}`}>
      {src ? <Image src={src} alt={alt} fill priority={priority} sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
        : <div className="absolute inset-0 grid place-items-center p-3 text-center text-sm">{tr("Photo à venir")} : {tr(alt)}</div>}
    </div>
  );
}
