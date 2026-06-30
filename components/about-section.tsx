import Image from "next/image"
import { Reveal } from "@/components/reveal"

const highlights = [
  { title: "Индивидуальный подход", text: "Образ под черты лица, повод и ваш характер." },
  { title: "Премиальная косметика", text: "Только люксовые бренды и стойкие текстуры." },
  { title: "Стойкость до 12 часов", text: "Безупречный вид с утра и до последнего кадра." },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-[0_40px_100px_-50px_rgba(150,80,90,0.5)]">
            <Image
              src="/images/about.png"
              alt="Визажист Maison Lumière в студии"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="glass absolute -right-3 bottom-10 hidden rounded-2xl px-7 py-5 text-center md:block">
            <p className="font-serif text-4xl text-primary">№1</p>
            <p className="text-[0.7rem] uppercase tracking-[0.25em] text-muted-foreground">
              Выбор невест
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-5 flex items-center gap-3 text-xs font-light uppercase tracking-[0.35em] text-muted-foreground">
              <span className="h-px w-10 bg-gold" />
              Обо мне
            </p>
            <h2 className="font-serif text-4xl font-light leading-tight text-foreground text-balance md:text-5xl">
              Красота, в которой
              <span className="italic text-primary"> вы — настоящая</span>
            </h2>
            <p className="mt-6 text-lg font-light leading-relaxed text-muted-foreground text-pretty">
              Меня зовут Анна. Уже более восьми лет я создаю образы, которые
              подчёркивают индивидуальность, а не скрывают её. Я работала на
              съёмках для глянца, свадьбах и закрытых вечерах — и каждый раз моя
              цель одна: чтобы вы чувствовали себя безупречно.
            </p>
            <p className="mt-4 text-lg font-light leading-relaxed text-muted-foreground text-pretty">
              Я верю в дорогой, но естественный результат: сияющую кожу, мягкие
              акценты и гармонию, которая остаётся с вами весь день.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {highlights.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 120}
                className="bg-card p-6"
              >
                <p className="font-serif text-lg text-primary">{item.title}</p>
                <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
