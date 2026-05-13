import Link from "next/link";
import DrinkCard from "./components/DrinkCard";
import { getAllDrinks } from "@/lib/drinks";

export default function HomePage() {
  const featuredDrinks = getAllDrinks().slice(0, 3); // Get first 3 drinks for featured

  const floatingPills = [
    { emoji: "🍵", name: "Matcha Zen Breeze", delay: "0s" },
    { emoji: "🍋", name: "Lemon Ginger Spark", delay: "0.3s" },
    { emoji: "🫐", name: "Blue Mind Focus", delay: "0.6s" },
    { emoji: "🌿", name: "Green Glow Elixir", delay: "0.9s" },
    { emoji: "☀️", name: "Monsella", delay: "1.2s" },
  ];

  return (
    <main className="w-full">
      {/* Hero Section */}
      <section 
        className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-[100px]"
        style={{
          background: 'radial-gradient(ellipse 65% 55% at 70% 15%, rgba(99,153,34,0.13) 0%, transparent 65%), radial-gradient(ellipse 45% 40% at 15% 85%, rgba(196,81,31,0.07) 0%, transparent 55%), #FAFAF5'
        }}
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-[6px] bg-[#EAF3DE] text-[#3B6D11] font-sans text-[11px] font-medium tracking-[2px] uppercase px-4 py-1.5 rounded-full border border-[#639922]/20 mb-5 animate-fade-up">
            ✦ HEALTHYSIP BY PURETHY
          </div>
          
          <h1 className="font-heading text-[clamp(44px,7vw,76px)] font-bold leading-[1.05] tracking-[-2px] text-[#1A1A0F] mb-5 max-w-[780px] animate-fade-up delay-100">
            Temukan Minuman Sehat<br/>
            Sesuai <em style={{ color: '#3B6D11', fontStyle: 'italic' }}>Mood-mu</em> 🌿
          </h1>
          
          <p className="font-sans text-[17px] font-light text-[#6B6B58] leading-[1.65] max-w-[480px] mx-auto mb-9 animate-fade-up delay-200">
            Kurangi minuman tinggi gula dengan rekomendasi minuman sehat yang cepat, ringan, dan pas dengan kebutuhan harianmu.
          </p>
          
          <div className="flex flex-row items-center justify-center gap-3 mb-16 animate-fade-up delay-300">
            <Link href="/mood-checkin">
              <button 
                className="bg-[#3B6D11] text-white border-none rounded-full px-8 py-3.5 font-sans text-[16px] font-medium shadow-[0_6px_24px_rgba(59,109,17,0.3)] transition-all duration-250 hover:bg-[#2D5016] hover:-translate-y-[2px] hover:shadow-[0_8px_32px_rgba(59,109,17,0.4)] active:translate-y-0"
              >
                Cek Mood Kamu &rarr;
              </button>
            </Link>
            <Link href="#">
              <button 
                className="bg-transparent text-[#6B6B58] border-[1.5px] border-black/15 rounded-full px-8 py-3.5 font-sans text-[16px] font-normal transition-all duration-250 hover:border-[#3B6D11] hover:text-[#3B6D11]"
              >
                Tentang Purethy
              </button>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-[800px] mt-4">
            {floatingPills.map((pill, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-[14px] px-4 py-2.5 shadow-[0_2px_16px_rgba(0,0,0,0.07)] border border-black/5 flex items-center gap-2.5 animate-float"
                style={{ animationDelay: pill.delay }}
              >
                <span className="text-[20px]">{pill.emoji}</span>
                <span className="font-sans text-[14px] font-medium text-[#1A1A0F]">{pill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="bg-[#F4F9EC] py-[100px] px-10 text-center">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-[#1A1A0F] mb-2">
            Cara Kerja HealthySip
          </h2>
          <p className="font-sans text-[16px] font-light text-[#6B6B58] mb-14">
            Tiga langkah mudah menuju kebiasaan minum yang lebih baik.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white rounded-[20px] p-[36px_28px] shadow-[0_2px_16px_rgba(0,0,0,0.05)] border border-black/5 text-center transition-all duration-250 hover:-translate-y-[6px] hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)]">
              <div className="w-[52px] h-[52px] bg-[#3B6D11] text-white rounded-full flex items-center justify-center font-heading text-[22px] font-bold mx-auto mb-5 shadow-[0_4px_16px_rgba(59,109,17,0.25)]">
                1
              </div>
              <h3 className="font-sans text-[17px] font-semibold text-[#1A1A0F] mb-2">Pilih Mood</h3>
              <p className="font-sans text-[14px] font-light text-[#6B6B58] leading-[1.6]">Beri tahu kami bagaimana perasaanmu atau apa yang sedang kamu butuhkan saat ini.</p>
            </div>
            
            {/* Step 2 */}
            <div className="bg-white rounded-[20px] p-[36px_28px] shadow-[0_2px_16px_rgba(0,0,0,0.05)] border border-black/5 text-center transition-all duration-250 hover:-translate-y-[6px] hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)]">
              <div className="w-[52px] h-[52px] bg-[#3B6D11] text-white rounded-full flex items-center justify-center font-heading text-[22px] font-bold mx-auto mb-5 shadow-[0_4px_16px_rgba(59,109,17,0.25)]">
                2
              </div>
              <h3 className="font-sans text-[17px] font-semibold text-[#1A1A0F] mb-2">Lihat Rekomendasi</h3>
              <p className="font-sans text-[14px] font-light text-[#6B6B58] leading-[1.6]">Dapatkan saran minuman sehat Purethy yang paling relevan dengan kondisimu.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-[20px] p-[36px_28px] shadow-[0_2px_16px_rgba(0,0,0,0.05)] border border-black/5 text-center transition-all duration-250 hover:-translate-y-[6px] hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)]">
              <div className="w-[52px] h-[52px] bg-[#3B6D11] text-white rounded-full flex items-center justify-center font-heading text-[22px] font-bold mx-auto mb-5 shadow-[0_4px_16px_rgba(59,109,17,0.25)]">
                3
              </div>
              <h3 className="font-sans text-[17px] font-semibold text-[#1A1A0F] mb-2">Nikmati & Simpan</h3>
              <p className="font-sans text-[14px] font-light text-[#6B6B58] leading-[1.6]">Nikmati minumanmu dengan perasaan lega, dan simpan ke favorit untuk nanti.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Drinks */}
      <section className="bg-white py-[100px] px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div>
              <h2 className="font-heading text-[36px] font-bold text-[#1A1A0F]">Pilihan Favorit</h2>
              <p className="font-sans text-[14px] font-light text-[#6B6B58]">Beberapa rekomendasi terbaik dari HealthySip.</p>
            </div>
            <Link 
              href="/mood-checkin"
              className="px-5 py-2 rounded-full border-[1.5px] border-black/15 font-sans text-[14px] text-[#6B6B58] transition-all duration-200 hover:border-[#3B6D11] hover:text-[#3B6D11]"
            >
              Lihat Semua Kategori
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredDrinks.map(drink => (
              <DrinkCard key={drink.id} drink={drink} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#3B6D11] py-[80px] px-10 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-[clamp(28px,4vw,44px)] font-bold text-[#FFFFFF] mb-3">
            Siap Mengurangi Minuman Manis?
          </h2>
          <p className="font-sans text-[16px] font-light text-white/75 mb-8">
            Jadikan HealthySip teman setiamu dalam memilih alternatif yang lebih sehat, enak, dan sesuai kebutuhan.
          </p>
          <Link href="/mood-checkin">
            <button className="bg-[#FFFFFF] text-[#3B6D11] border-none rounded-full px-9 py-3.5 font-sans text-[16px] font-semibold shadow-[0_4px_24px_rgba(0,0,0,0.15)] transition-all duration-250 hover:bg-[#EAF3DE] hover:-translate-y-[2px]">
              Mulai Sekarang
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}