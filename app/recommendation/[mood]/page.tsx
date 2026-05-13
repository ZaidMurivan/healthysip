import { getDrinksByMood, getMoodBySlug, getAllMoods } from "@/lib/drinks";
import DrinkCard from "@/app/components/DrinkCard";
import BackButton from "@/app/components/BackButton";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const moods = getAllMoods();
  return moods.map((mood) => ({
    mood: mood.slug,
  }));
}

export default async function RecommendationPage({ params }: { params: Promise<{ mood: string }> }) {
  const { mood: moodSlug } = await params;
  const mood = getMoodBySlug(moodSlug);
  const drinks = getDrinksByMood(moodSlug);

  if (!mood || drinks.length === 0) {
    notFound();
  }

  return (
    <main className="w-full bg-[#FFFFFF] min-h-screen px-10 pt-[100px] pb-[80px]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 flex justify-start">
          <BackButton />
        </div>
        
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center bg-[#EAF3DE] text-[#3B6D11] font-sans text-[11px] font-medium tracking-[2px] uppercase px-4 py-1.5 rounded-full border border-[#639922]/20 mb-6 animate-fade-up">
            {mood.emoji} MOOD KAMU: {mood.title}
          </div>
          
          <h2 className="font-heading text-[44px] font-bold text-[#1A1A0F] mb-4 animate-fade-up delay-100">
            Rekomendasi Untukmu
          </h2>
          
          <p className="font-sans text-[15px] font-light text-[#6B6B58] max-w-[500px] animate-fade-up delay-200">
            Berdasarkan kondisimu saat ini, berikut adalah pilihan terbaik dari Purethy untuk menemani harimu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 animate-fade-up delay-300">
          {drinks.map((drink) => (
            <DrinkCard key={drink.id} drink={drink} />
          ))}
        </div>

        <div className="flex flex-col items-center border-t border-black/5 pt-16 animate-fade-up delay-400">
          <h3 className="font-heading text-[24px] font-semibold text-[#1A1A0F] mb-6">Mood kamu berubah?</h3>
          <Link href="/mood-checkin">
            <button className="bg-transparent text-[#6B6B58] border-[1.5px] border-black/15 rounded-full px-8 py-3.5 font-sans text-[15px] font-medium transition-all duration-250 hover:border-[#3B6D11] hover:text-[#3B6D11]">
              Coba Mood Lain
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
