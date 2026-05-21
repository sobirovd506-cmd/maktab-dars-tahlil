export function LoadingSpinner({ className = "" }: { className?: string }) {
  return (
    <div className={`flex min-h-screen items-center justify-center page-gradient ${className}`}>
      <div className="flex flex-col items-center gap-4 animate-fade-in">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-4 border-indigo-100" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        </div>
        <p className="text-sm text-slate-500 animate-pulse">Yuklanmoqda...</p>
      </div>
    </div>
  );
}
