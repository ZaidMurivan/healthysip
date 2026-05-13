"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getAllMoods } from "@/lib/drinks";
import BackButton from "../components/BackButton";

export default function MoodCheckinPage() {
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  
  // Note: getAllMoods could be imported in a server component and passed down, 
  // but since it's just importing from a local json in lib, it works in client too.
  const moods = getAllMoods();

  const handleContinue = () => {
    if (selectedMood) {
      router.push(`/recommendation/${selectedMood}`);
    }
  };

  return (
    <main className="w-full bg-[#FAFAF5] min-h-screen px-10 pt-[120px] pb-[80px]">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <div className="w-full mb-8 flex justify-start">
          <BackButton />
        </div>
        
        <div className="font-sans text-[11px] font-medium tracking-[3px] uppercase text-[#639922] mb-3">
          Langkah 1
        </div>
        <h1 className="font-heading text-[52px] font-bold text-[#1A1A0F] tracking-[-1px] text-center mb-4">
          Bagaimana perasaan kamu hari ini?
        </h1>
        <p className="font-sans text-[16px] font-light text-[#6B6B58] text-center max-w-[500px] mb-12">
          Pilih kebutuhan atau mood kamu sekarang, dan kami akan merekomendasikan minuman yang paling pas untukmu.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full mb-12">
          {moods.map((mood) => {
            const isSelected = selectedMood === mood.slug;
            return (
              <div
                key={mood.slug}
                onClick={() => setSelectedMood(mood.slug)}
                className={`rounded-[20px] p-[32px_24px] text-center transition-all duration-250 shadow-[0_2px_12px_rgba(0,0,0,0.04)] cursor-none
                  ${isSelected 
                    ? 'border-[2px] border-[#3B6D11] bg-[#EAF3DE] -translate-y-[5px] shadow-[0_12px_36px_rgba(59,109,17,0.14)]' 
                    : 'bg-[#FFFFFF] border-[2px] border-transparent hover:border-[#3B6D11] hover:-translate-y-[5px] hover:shadow-[0_12px_36px_rgba(59,109,17,0.14)]'
                  }`}
              >
                <div className="text-[44px] mb-3">{mood.emoji}</div>
                <h3 className="font-sans text-[16px] font-semibold text-[#1A1A0F] mb-1.5">{mood.title}</h3>
                <p className="font-sans text-[13px] font-light text-[#6B6B58] leading-[1.5]">
                  {mood.description}
                </p>
              </div>
            );
          })}
        </div>

        <button
          onClick={handleContinue}
          disabled={!selectedMood}
          className={`rounded-full px-9 py-3.5 font-sans text-[16px] font-medium transition-all duration-300 w-full md:w-auto
            ${selectedMood 
              ? 'bg-[#3B6D11] text-[#FFFFFF] shadow-[0_6px_24px_rgba(59,109,17,0.3)] cursor-none hover:bg-[#2D5016] hover:-translate-y-[2px]' 
              : 'bg-[rgba(59,109,17,0.35)] text-white/70 cursor-not-allowed'
            }`}
        >
          Lihat Rekomendasi &rarr;
        </button>
      </div>
    </main>
  );
}