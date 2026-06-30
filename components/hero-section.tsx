import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        {/* Text */}
        <div className="relative z-10 order-2 lg:order-1">
          <p className="mb-6 flex items-center gap-3 text-xs font-light uppercase tracking-[0.35em] text-muted-foreground">
            <span className="h-px w-10 bg-gold" />
            Premium Makeup Studio
          </p>
          <h1 className="font-serif text-5xl font-light leading-[0.95] tracking-tight text-foreground text-balance sm:text-6xl md:text-7xl xl:text-8xl">
            Luxury
            <br />
            <span className="italic text-primary">Makeup</span> Artist
          </h1>
          <p className="mt-7 max-w-md text-lg font-light leading-relaxed text-muted-foreground text-pretty">
            Подчеркну твою естественную красоту. Безупречный образ для самых
            важных моментов — с вниманием к каждой детали.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#booking"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 hover:gap-3 hover:shadow-[0_20px_50px_-20px_rgba(150,70,80,0.7)]"
            >
              Записаться
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-border px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:border-gold hover:text-primary"
            >
              Смотреть работы
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-border pt-7">
            <Stat value="8 лет" label="Опыта" />
            <span className="h-10 w-px bg-border" />
            <Stat value="1200+" label="Образов" />
            <span className="h-10 w-px bg-border" />
            <Stat value="100%" label="Любви к делу" />
          </div>
        </div>

        {/* Image */}
        <div className="relative order-1 lg:order-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-[0_40px_120px_-50px_rgba(150,80,90,0.55)]">
            <Image
              src="/images/hero.png"
              alt="Премиальный образ макияжа от визажиста Maison Lumière"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/15 to-transparent" />
          </div>

          {/* floating glass card */}
          <div className="glass absolute -bottom-6 left-4 rounded-2xl px-6 py-4 md:left-auto md:right-6">
            <p className="font-serif text-2xl italic text-primary">Dior · Chanel</p>
            <p className="text-[0.7rem] uppercase tracking-[0.25em] text-muted-foreground">
              Стиль премиальных брендов
            </p>
          </div>
        </div>
      </div>

      {/* decorative gradient glow */}
      <div className="pointer-events-none absolute -top-24 right-0 -z-0 size-[28rem] rounded-full bg-accent/40 blur-3xl" />
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-2xl text-foreground md:text-3xl">{value}</p>
      <p className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
    </div>
  )
}
