"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    name: "Мария К.",
    role: "Невеста",
    image: "/images/client-2.png",
    text: "Анна создала образ моей мечты. Макияж держался весь день и ночь, а на фотографиях кожа выглядела просто роскошно. Это была лучшая часть подготовки к свадьбе!",
  },
  {
    name: "Екатерина Л.",
    role: "Съёмка для журнала",
    image: "/images/client-1.png",
    text: "Профессионализм высочайшего уровня. Анна тонко чувствует свет и камеру — образ получился именно таким editorial, как мы задумывали. Однозначно рекомендую.",
  },
  {
    name: "София Р.",
    role: "Вечерний образ",
    image: "/images/client-3.png",
    text: "Чувствовала себя самой собой, только лучше. Никакой 'маски', только сияние и элегантность. Уже записалась снова — теперь это мой визажист навсегда.",
  },
]

export function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const count = testimonials.length

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const prev = () => setIndex((i) => (i - 1 + count) % count)

  useEffect(() => {
    const id = setInterval(next, 6000)
    return () => clearInterval(id)
  }, [next])

  const active = testimonials[index]

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-primary py-24 text-primary-foreground md:py-36"
    >
      <div className="pointer-events-none absolute -left-20 top-10 size-80 rounded-full bg-accent/20 blur-3xl" />
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <p className="mb-5 flex items-center justify-center gap-3 text-xs font-light uppercase tracking-[0.35em] text-primary-foreground/70">
          <span className="h-px w-10 bg-gold" />
          Отзывы
          <span className="h-px w-10 bg-gold" />
        </p>
        <h2 className="font-serif text-4xl font-light leading-tight text-balance md:text-5xl">
          Что говорят <span className="italic text-gold">клиенты</span>
        </h2>

        <div className="relative mt-14">
          <Quote className="mx-auto size-10 text-gold" />

          <div className="mt-6 min-h-[180px]">
            <div className="mb-5 flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-gold text-gold" />
              ))}
            </div>
            <p
              key={index}
              className="mx-auto max-w-2xl font-serif text-2xl font-light italic leading-relaxed text-pretty md:text-3xl"
            >
              “{active.text}”
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="relative size-14 overflow-hidden rounded-full ring-2 ring-gold/60">
              <Image
                src={active.image || "/placeholder.svg"}
                alt={active.name}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="text-left">
              <p className="font-serif text-lg">{active.name}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
                {active.role}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label="Предыдущий отзыв"
            onClick={prev}
            className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/30 transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Отзыв ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-8 bg-gold" : "w-1.5 bg-primary-foreground/40",
                )}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Следующий отзыв"
            onClick={next}
            className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/30 transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
