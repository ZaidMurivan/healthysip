import { getDrinkBySlug } from "@/lib/drinks";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import OrderWhatsAppButton from "@/app/components/OrderWhatsAppButton";

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const drinkSlug = typeof params.drink === "string" ? params.drink : null;

  if (!drinkSlug) {
    redirect("/");
  }

  const drink = getDrinkBySlug(drinkSlug);

  if (!drink) {
    redirect("/");
  }

  return (
    <main className="w-full min-h-screen bg-cream flex items-center justify-center py-16 px-6">
      <div className="w-full max-w-[480px] bg-white rounded-[20px] p-8 shadow-elevated border border-primary/10 text-center">
        <h1 className="font-heading text-[28px] font-bold text-dark mb-6">
          Konfirmasi Ordermu
        </h1>
        
        <div className="bg-cream rounded-xl p-6 mb-6 flex flex-col items-center">
          <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-sm mb-4">
            <Image
              src={drink.image_url}
              alt={drink.name}
              fill
              className="object-cover"
              sizes="128px"
            />
          </div>
          <h2 className="font-heading text-xl font-bold text-dark mb-2">{drink.name}</h2>
          <p className="text-sm text-muted">{drink.benefits}</p>
        </div>

        <p className="text-sm text-muted mb-8 leading-relaxed">
          Setelah klik konfirmasi, kamu akan diarahkan ke WhatsApp Purethy untuk menyelesaikan order.
        </p>

        <div className="flex flex-col gap-3">
          <OrderWhatsAppButton drinkName={drink.name} drinkId={drink.id} />
          
          <Link
            href={`/drinks/${drink.slug}`}
            className="flex items-center justify-center w-full h-12 rounded-full font-medium text-dark hover:bg-black/5 transition-colors"
          >
            Batal
          </Link>
        </div>
      </div>
    </main>
  );
}
