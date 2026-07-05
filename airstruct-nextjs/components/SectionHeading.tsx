export function SectionHeading({
  tag,
  title,
  subtitle,
  center = false,
  light = false,
}: {
  tag?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      {tag && (
        <span className={`text-[10px] font-black uppercase tracking-widest ${light ? "text-[#e63946]/70" : "text-[#e63946]"}`}>
          {tag}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl font-black leading-tight mt-2 ${light ? "text-white" : "text-[#1a2744]"} ${
          center ? "max-w-2xl mx-auto" : "max-w-xl"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm leading-relaxed ${light ? "text-white/55" : "text-[#1a2744]/55"} ${
            center ? "max-w-2xl mx-auto" : "max-w-xl"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
