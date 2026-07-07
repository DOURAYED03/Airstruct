export default function Loading() {
  return (
    <main className="min-h-[60vh] bg-white">
      <section className="relative overflow-hidden bg-[#f8f9fc] border-b border-[#1a2744]/8 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse max-w-3xl mx-auto text-center">
            <div className="h-3 w-24 mx-auto rounded-full bg-[#e63946]/20" />
            <div className="h-10 w-4/5 mx-auto mt-4 rounded-xl bg-[#1a2744]/10" />
            <div className="h-5 w-full max-w-2xl mx-auto mt-5 rounded-lg bg-[#1a2744]/8" />
            <div className="h-5 w-3/4 mx-auto mt-3 rounded-lg bg-[#1a2744]/8" />
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({length: 8}).map((_, index) => (
            <div key={index} className="animate-pulse rounded-2xl border border-[#1a2744]/8 bg-[#f8f9fc] p-5">
              <div className="h-40 rounded-xl bg-[#1a2744]/8" />
              <div className="h-4 w-3/4 rounded-full bg-[#1a2744]/10 mt-4" />
              <div className="h-3 w-1/2 rounded-full bg-[#1a2744]/8 mt-3" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
