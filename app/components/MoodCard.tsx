import Link from "next/link";

type MoodCardProps = {
  slug: string;
  title: string;
  emoji: string;
  description: string;
};

export default function MoodCard({ slug, title, emoji, description }: MoodCardProps) {
  return (
    <Link 
      href={`/recommendation/${slug}`}
      className="block bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-card hover:shadow-elevated hover:scale-[1.02] hover:border-primary/40 border border-white/60 transition-all duration-300 relative overflow-hidden group"
    >
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500 z-0"></div>
      <div className="relative z-10">
        <div className="text-5xl mb-4">{emoji}</div>
        <h3 className="font-heading font-bold text-xl mb-2 text-dark">{title}</h3>
        <p className="text-muted text-sm">
          {description}
        </p>
      </div>
    </Link>
  );
}
