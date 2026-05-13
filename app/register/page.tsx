import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="w-full bg-[#FAFAF5] min-h-screen flex items-center justify-center px-6 pt-[100px] pb-[60px]">
      <div className="w-full max-w-[440px] bg-white rounded-[24px] p-[48px_40px] shadow-[0_4px_40px_rgba(0,0,0,0.07)] border border-black/5 animate-scale-in">
        <div className="text-center mb-8">
          <h1 className="font-heading text-[30px] font-bold text-[#1A1A0F] mb-1">Buat Akun</h1>
          <p className="font-sans text-[14px] font-light text-[#6B6B58] mb-[32px]">Mulai perjalanan sehatmu dengan HealthySip.</p>
        </div>

        <form className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="font-sans text-[13px] font-medium text-[#1A1A0F] mb-1.5">Nama Lengkap</label>
            <input 
              type="text" 
              placeholder="Nama Kamu"
              className="w-full h-[48px] border-[1.5px] border-black/10 rounded-[12px] px-4 font-sans text-[15px] bg-[#FAFAF5] text-[#1A1A0F] outline-none transition-all duration-200 focus:border-[#3B6D11] focus:shadow-[0_0_0_3px_rgba(59,109,17,0.12)]"
            />
          </div>
          <div className="flex flex-col">
            <label className="font-sans text-[13px] font-medium text-[#1A1A0F] mb-1.5">Email</label>
            <input 
              type="email" 
              placeholder="nama@email.com"
              className="w-full h-[48px] border-[1.5px] border-black/10 rounded-[12px] px-4 font-sans text-[15px] bg-[#FAFAF5] text-[#1A1A0F] outline-none transition-all duration-200 focus:border-[#3B6D11] focus:shadow-[0_0_0_3px_rgba(59,109,17,0.12)]"
            />
          </div>
          <div className="flex flex-col">
            <label className="font-sans text-[13px] font-medium text-[#1A1A0F] mb-1.5">Password</label>
            <input 
              type="password" 
              placeholder="Minimal 8 karakter"
              className="w-full h-[48px] border-[1.5px] border-black/10 rounded-[12px] px-4 font-sans text-[15px] bg-[#FAFAF5] text-[#1A1A0F] outline-none transition-all duration-200 focus:border-[#3B6D11] focus:shadow-[0_0_0_3px_rgba(59,109,17,0.12)]"
            />
          </div>

          <button 
            type="submit" 
            className="w-full h-[52px] bg-[#3B6D11] text-[#FFFFFF] border-none rounded-full font-sans text-[16px] font-semibold shadow-[0_6px_24px_rgba(59,109,17,0.3)] transition-all duration-250 mt-4 hover:bg-[#2D5016] hover:-translate-y-[1px]"
          >
            Buat Akun
          </button>
        </form>

        <p className="text-center font-sans text-[14px] font-light text-[#6B6B58] mt-8">
          Sudah punya akun? <Link href="/login" className="font-medium text-[#3B6D11] hover:underline">Masuk di sini</Link>
        </p>
      </div>
    </main>
  );
}
