export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-3xl space-y-8">
        
        <div className="h-12 w-1/3 bg-gray-200 rounded-lg animate-pulse mx-auto"></div>

  
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
          <div className="h-6 w-1/4 bg-gray-200 rounded-full animate-pulse"></div>
          <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
          <div className="space-y-2">
            <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 w-2/3 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>

      
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-purple-600 font-semibold animate-pulse">Loading amazing content...</p>
        </div>

      </div>
    </div>
  );
}