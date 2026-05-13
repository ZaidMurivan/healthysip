import Link from "next/link";
import DrinkCard from "@/app/components/DrinkCard";

export default function FavoritesPage() {
  // Placeholder: simulating no favorites for now
  const hasFavorites = false;
  // If we had favorites: const favoriteDrinks = getAllDrinks().slice(0, 2);

  return (
    <main className="w-full bg-[#FAFAF5] min-h-screen px-10 pt-[100px] pb-[80px]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 border-b border-black/5 pb-8">
          <h1 className="font-heading text-[40px] font-bold text-[#1A1A0F] mb-2 animate-fade-up">
            Minuman Favorit Kamu
          </h1>
          <p className="font-sans text-[14px] font-light text-[#6B6B58] animate-fade-up delay-100">
            Simpan minuman yang paling pas dengan mood-mu di sini.
          </p>
        </div>

        {hasFavorites ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up delay-200">
            {/* 
              {favoriteDrinks.map(drink => (
                <div key={drink.id} className="relative group">
                  <DrinkCard drink={drink} />
                  <button className="absolute top-4 left-4 z-20 bg-[rgba(196,81,31,0.1)] text-[#C4511F] border-none rounded-full px-[14px] py-[4px] font-sans text-[12px] font-medium transition-all duration-200 hover:bg-[rgba(196,81,31,0.2)]">
                    Hapus
                  </button>
                </div>
              ))} 
            */}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-[80px_20px] text-center animate-fade-up delay-200">
            <div className="text-[64px] mb-4">🍃</div>
            <h2 className="font-heading text-[24px] font-bold text-[#1A1A0F] mb-3">Belum ada favorit</h2>
            <p className="font-sans text-[18px] font-light text-[#6B6B58] mb-8 max-w-[400px]">
              Kamu belum menyimpan minuman apapun. Coba cek mood kamu sekarang untuk mendapatkan rekomendasi yang pas!
            </p>
            <Link href="/mood-checkin">
              <button className="bg-[#3B6D11] text-[#FFFFFF] border-none rounded-full px-8 py-3.5 font-sans text-[16px] font-medium shadow-[0_6px_24px_rgba(59,109,17,0.3)] transition-all duration-250 hover:bg-[#2D5016] hover:-translate-y-[2px]">
                Cek Mood Sekarang
              </button>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
