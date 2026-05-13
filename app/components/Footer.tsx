import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A0F] px-10 py-12 text-center mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <Link href="/" className="font-heading text-[18px] text-[#FFFFFF] mb-1.5">
          Healthy<span className="text-[#639922]">Sip.</span>
        </Link>
        <p className="font-sans text-[13px] text-white/50 mb-6">
          Find Your Perfect Healthy Drink Based on Your Mood.
        </p>
        <div className="font-sans text-[12px] text-white/30">
          &copy; {new Date().getFullYear()} HealthySip by Purethy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
