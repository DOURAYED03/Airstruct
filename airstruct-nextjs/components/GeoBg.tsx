export function GeoBg({ density = "normal" }: { density?: "normal" | "light" }) {
  const op = density === "light" ? "3" : "4";
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className={`absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1a2744]/${op}`} />
      <div className={`absolute top-1/2 -left-32 w-64 h-64 rounded-full bg-[#e63946]/${op}`} />
      <div className="absolute bottom-8 right-1/3 w-48 h-48 rounded-full border border-[#1a2744]/8" />
      <div className="absolute top-1/4 right-1/4 w-28 h-28 rounded-full border-2 border-[#e63946]/8" />
    </div>
  );
}
