export default function Loading() {
  return (
    <div className="fixed inset-0 bg-cream/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
      <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
      <p className="text-primary font-medium tracking-wide animate-pulse">Meracik minumanmu...</p>
    </div>
  )
}
