import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function ProfilePage() {
  const { data: { session } } = await supabase.auth.getSession();
  const userId = session?.user?.id;
  
  let orders: any[] = [];
  if (userId) {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (data) {
      orders = data;
    }
  }

  return (
    <main className="w-full px-6 py-16 flex-1">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 border-b border-primary/10 pb-6">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-2">
            Profil Kamu
          </h1>
          <p className="text-muted">Kelola akun dan preferensimu.</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-primary/10 mb-8">
          <div className="flex items-center gap-6 mb-8 border-b border-primary/10 pb-8">
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center text-3xl font-bold font-heading">
              {session?.user?.email ? session.user.email[0].toUpperCase() : "U"}
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-dark">
                {session?.user?.email?.split('@')[0] || "User Name"}
              </h2>
              <p className="text-muted">{session?.user?.email || "user@example.com"}</p>
              <div className="mt-2 text-xs bg-cream text-muted px-3 py-1 inline-block rounded-full">
                Bergabung: Mei 2026
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Link href="/favorites" className="flex items-center justify-between p-4 rounded-xl border border-primary/10 hover:border-primary/30 transition-colors group">
              <div className="flex items-center gap-3">
                <span className="text-2xl">❤️</span>
                <span className="font-medium text-dark">Minuman Favorit</span>
              </div>
              <svg className="w-5 h-5 text-muted group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            
            <button className="flex items-center justify-between p-4 rounded-xl border border-primary/10 hover:border-accent hover:bg-accent/5 transition-colors group text-left mt-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🚪</span>
                <span className="font-medium text-accent">Keluar (Logout)</span>
              </div>
            </button>
          </div>
        </div>

        {/* Section Riwayat Order */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-primary/10">
          <h2 className="font-heading text-2xl font-bold text-dark mb-6 border-b border-primary/10 pb-4">
            Riwayat Order
          </h2>
          
          {orders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-muted">Belum ada order. Coba mood check-in dulu!</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {orders.map((order) => (
                <div key={order.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border border-primary/10 bg-cream/30">
                  <div>
                    <h3 className="font-bold text-dark mb-1">{order.drink_name}</h3>
                    <p className="text-xs text-muted">
                      {new Date(order.created_at).toLocaleDateString('id-ID', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div className="mt-3 md:mt-0">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      order.status === 'confirmed' 
                        ? 'bg-[#EAF3DE] text-[#3B6D11]' 
                        : 'bg-[#FFF8E7] text-[#92400E]'
                    }`}>
                      {order.status === 'confirmed' ? 'Dikonfirmasi' : 'Menunggu'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
