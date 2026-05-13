import { getDrinkBySlug, getAllDrinks } from "@/lib/drinks";
import BackButton from "@/app/components/BackButton";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const drinks = getAllDrinks();
  return drinks.map((drink) => ({
    slug: drink.slug,
  }));
}

export default async function DrinkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const drink = getDrinkBySlug(slug);

  if (!drink) {
    notFound();
  }

  return (
    <main className="w-full bg-[#FAFAF5] min-h-screen px-10 pt-[100px] pb-[80px]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex justify-start">
          <BackButton />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[64px] items-start">
          {/* Kolom Kiri (Gambar) */}
          <div className="rounded-[20px] overflow-hidden h-[480px] sticky top-[100px] shadow-[0_4px_32px_rgba(0,0,0,0.08)] bg-[#EAF3DE] flex items-center justify-center relative">
            <Image
              src={drink.image_url}
              alt={drink.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          
          {/* Kolom Kanan (Konten) */}
          <div className="flex flex-col">
            <div className="inline-flex items-center bg-[#EAF3DE] text-[#3B6D11] font-sans text-[11px] font-medium tracking-[2px] uppercase px-4 py-1.5 rounded-full border border-[#639922]/20 mb-3 self-start">
              {drink.mood_category.replace("-", " ")}
            </div>
            
            <h1 className="font-heading text-[44px] font-bold text-[#1A1A0F] leading-[1.1] mb-4">
              {drink.name}
            </h1>
            
            <p className="font-sans text-[15px] font-light text-[#6B6B58] leading-[1.75] mb-7">
              {drink.description}
            </p>

            <div className="mb-6">
              <h3 className="font-sans text-[11px] font-semibold tracking-[2px] uppercase text-[#639922] mb-3">
                Manfaat Utama
              </h3>
              <ul className="flex flex-col gap-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#3B6D11] mt-0.5">✓</span>
                  <span className="font-sans text-[14px] text-[#1A1A0F]">{drink.benefits}</span>
                </li>
              </ul>
            </div>

            <div className="mb-10">
              <h3 className="font-sans text-[11px] font-semibold tracking-[2px] uppercase text-[#639922] mb-3">
                Komposisi
              </h3>
              <div className="flex flex-wrap gap-2">
                {drink.ingredients.map((ingredient, idx) => (
                  <span key={idx} className="bg-[#EAF3DE] text-[#3B6D11] px-3 py-1.5 rounded-full font-sans text-[12px] font-medium border border-[#639922]/20">
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-black/5 flex flex-col gap-3">
              <button className="w-full bg-[#3B6D11] text-[#FFFFFF] border-none rounded-full h-[52px] font-sans text-[16px] font-medium shadow-[0_4px_20px_rgba(59,109,17,0.25)] transition-all duration-250 hover:bg-[#2D5016] hover:-translate-y-[2px] flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Simpan ke Favorit
              </button>

              {process.env.NEXT_PUBLIC_PURETHY_WA_NUMBER && (
                <Link
                  href={`/order?drink=${drink.slug}`}
                  className="w-full bg-[#25D366] text-[#FFFFFF] border-none rounded-full h-[52px] font-sans text-[16px] font-medium shadow-[0_4px_20px_rgba(37,211,102,0.3)] transition-all duration-250 hover:bg-[#1ebe5d] hover:-translate-y-[2px] flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Order via WhatsApp
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
