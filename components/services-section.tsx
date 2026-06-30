import { ArrowUpRight, Check } from "lucide-react"
import { Reveal } from "@/components/reveal"

const services = [
  {
    title: "Свадебный макияж",
    price: "от 12 000 ₽",
    description: "Стойкий образ для самого важного дня, который продержится до последнего танца.",
    features: ["Пробный образ", "Стойкость до 14 часов", "Сопровождение утром"],
    featured: false,
  },
  {
    title: "Вечерний макияж",
    price: "от 6 500 ₽",
    description: "Выразительный и элегантный образ для торжества, ужина или особого вечера.",
    features: ["Подбор под образ", "Ламинирование ресниц", "Укладка по желанию"],
    featured: true,
  },
  {
    title: "Образ на фотосессию",
    price: "от 8 000 ₽",
    description: "Макияж, который безупречно читается в кадре и при студийном свете.",
    features: ["Несколько образов", "Работа с фотографом", "Контуринг для камеры"],
    featured: false,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-5 flex items-center justify-center gap-3 text-xs font-light uppercase tracking-[0.35em] text-muted-foreground">
            <span className="h-px w-10 bg-gold" />
            Услуги и цены
            <span className="h-px w-10 bg-gold" />
          </p>
          <h2 className="font-serif text-4xl font-light leading-tight text-foreground text-balance md:text-5xl">
            Выберите <span className="italic text-primary">свой образ</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal
              key={service.title}
              delay={i * 130}
              className={
                service.featured
                  ? "relative flex flex-col rounded-3xl border border-gold/60 bg-primary p-8 text-primary-foreground shadow-[0_40px_100px_-50px_rgba(150,80,90,0.6)]"
                  : "relative flex flex-col rounded-3xl border border-border bg-card p-8"
              }
            >
              {service.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-gold px-4 py-1 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-gold-foreground">
                  Популярное
                </span>
              )}
              <h3 className="font-serif text-2xl">{service.title}</h3>
              <p
                className={
                  service.featured
                    ? "mt-4 font-serif text-4xl"
                    : "mt-4 font-serif text-4xl text-primary"
                }
              >
                {service.price}
              </p>
              <p
                className={
                  service.featured
                    ? "mt-4 text-sm font-light leading-relaxed text-primary-foreground/80"
                    : "mt-4 text-sm font-light leading-relaxed text-muted-foreground"
                }
              >
                {service.description}
              </p>

              <ul className="mt-7 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-light">
                    <Check
                      className={
                        service.featured ? "size-4 shrink-0 text-gold" : "size-4 shrink-0 text-primary"
                      }
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className={
                  service.featured
                    ? "group mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-card px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-primary transition-all hover:gap-3"
                    : "group mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-all hover:border-gold hover:gap-3"
                }
              >
                Записаться
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
