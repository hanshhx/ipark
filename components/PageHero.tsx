import Link from "next/link";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}: Props) {
  return (
    <section className="relative bg-gradient-to-br from-navy-800 via-navy-700 to-navy-600 text-cream-50 pt-32 lg:pt-40 pb-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-bronze-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-cream-100 rounded-full blur-3xl" />
      </div>
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center gap-3 mb-4 animate-fade-in">
          <span className="w-8 h-px bg-bronze-300" />
          <div className="text-xs tracking-[0.3em] text-bronze-200 uppercase font-bold">
            {eyebrow}
          </div>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight animate-fade-up">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base md:text-lg text-cream-200 leading-relaxed animate-fade-up">
            {subtitle}
          </p>
        )}
        {breadcrumbs && (
          <nav className="mt-6 flex items-center gap-2 text-xs text-cream-200">
            <Link href="/" className="hover:text-bronze-200">홈</Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="text-cream-300/60">›</span>
                {b.href ? (
                  <Link href={b.href} className="hover:text-bronze-200">{b.label}</Link>
                ) : (
                  <span className="text-cream-50 font-bold">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
