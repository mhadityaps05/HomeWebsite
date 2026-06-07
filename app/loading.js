export default function Loading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-white">
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-white/20" />
          <div className="absolute inset-0 rounded-full border-4 border-t-white animate-spin" />
        </div>
        <div className="space-y-2 text-center">
          <p className="text-2xl font-semibold">Loading...</p>
          <p className="text-sm text-white/70">
            Preparing the experience for you.
          </p>
        </div>
      </div>
    </div>
  )
}
