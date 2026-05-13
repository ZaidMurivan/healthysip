import Image from "next/image";
import Link from "next/link";
import { Drink } from "@/lib/drinks";

export default function DrinkCard({ drink }: { drink: Drink }) {
  return (
    <div className="group rounded-[20px] overflow-hidden border-[1.5px] border-black/5 bg-[#FAFAF5] transition-all duration-250 hover:-translate-y-[6px] hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)] flex flex-col h-full">
      <div className="relative h-[220px] overflow-hidden">
        <Image
          src={drink.image_url}
          alt={drink.name}
          fill
          className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3 bg-white/92 backdrop-blur-sm text-[#3B6D11] font-sans text-[11px] font-medium px-3 py-1 rounded-full border border-[#639922]/20 capitalize">
          {drink.mood_category.replace("-", " ")}
        </div>
      </div>
      <div className="p-5 bg-[#FFFFFF] flex flex-col flex-1">
        <h3 className="font-sans text-[16px] font-semibold text-[#1A1A0F] mb-1.5">{drink.name}</h3>
        <p className="font-sans text-[13px] font-light text-[#6B6B58] line-clamp-2 mb-3 flex-1">
          {drink.benefits}
        </p>
        <Link 
          href={`/drinks/${drink.slug}`}
          className="font-sans text-[13px] font-medium text-[#3B6D11] no-underline hover:underline flex items-center gap-1 mt-auto"
        >
          Lihat Detail &rarr;
        </Link>
      </div>
    </div>
  );
}
