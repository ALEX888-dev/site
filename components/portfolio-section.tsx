"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Reveal } from "@/components/reveal"

type Category = "all" | "bridal" | "evening" | "natural" | "editorial"

const filters: { key: Category; label: string }[] = [
  { key: "all", label: "Все" },
  { key: "bridal", label: "Свадебный" },
  { key: "evening", label: "Вечерний" },
  { key: "natural", label: "Natural" },
  { key: "editorial", label: "Editorial" },
]

const works: { src: string; category: Exclude<Category, "all">; title: string }[] = [
  { src: "/images/portfolio-bridal-1.png", category: "bridal", title: "Утро невесты" },
  { src: "/images/portfolio-evening-1.png", category: "evening", title: "Smokey gold" },
  { src: "/images/portfolio-editorial-1.png", category: "editorial", title: "Gold leaf" },
  { src: "/images/portfolio-natural-1.png", category: "natural", title: "Чистая кожа" },
  { src: "/images/portfolio-bridal-2.png", category: "bridal", title: "Нежность" },
  { src: "/images/portfolio-evening-2.png", category: "evening", title: "Bronze glam" },
  { src: "/images/portfolio-editorial-2.png", category: "editorial", title: "Glossy" },
  { src: "/images/portfolio-natural-2.png", category: "natural", title: "Clean girl" },
]

export function PortfolioSection() {
  const [active, setActive] = useState<Category>("all")
  const filtered = active === "all" ? works : works.filter((w) => w.category === active)

  return (
    <section id="portfolio" className="relative bg-secondary/40 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-5 flex items-center justify-center gap-3 text-xs font-light uppercase tracking-[0.35em] text-muted-foreground">
            <span className="h-px w-10 bg-gold" />
            Портфолио
            <span className="h-px w-10 bg-gold" />
          </p>
          <h2 className="font-serif text-4xl font-light leading-tight text-foreground text-balance md:text-5xl">
            Избранные <span className="italic text-primary">образы</span>
          </h2>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setActive(f.key)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300",
                active === f.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {filtered.map((work, i) => (
            <Reveal
              key={work.src}
              delay={(i % 4) * 90}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <Image
                src={work.src || "/placeholder.svg"}
                alt={`${work.title} — макияж`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:blur-[1px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-serif text-xl text-primary-foreground">{work.title}</p>
                <p className="text-[0.7rem] uppercase tracking-[0.25em] text-primary-foreground/80">
                  {filters.find((f) => f.key === work.category)?.label}
                </p>
              </div>
              {/* gold glow ring */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/60" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
