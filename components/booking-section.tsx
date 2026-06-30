"use client"

import { useState, type FormEvent } from "react"
import { Check, Sparkles } from "lucide-react"

const serviceOptions = [
  "Свадебный макияж",
  "Вечерний макияж",
  "Образ на фотосессию",
  "Другое",
]

export function BookingSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="booking" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_50px_120px_-60px_rgba(150,80,90,0.5)]">
          <div className="grid lg:grid-cols-2">
            {/* Left visual panel */}
            <div className="relative hidden flex-col justify-between bg-secondary/60 p-10 lg:flex">
              <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-accent/40 blur-3xl" />
              <div className="relative">
                <p className="flex items-center gap-3 text-xs font-light uppercase tracking-[0.35em] text-muted-foreground">
                  <span className="h-px w-10 bg-gold" />
                  Запись
                </p>
                <h2 className="mt-6 font-serif text-4xl font-light leading-tight text-foreground text-balance">
                  Запишитесь на свой
                  <span className="italic text-primary"> идеальный образ</span>
                </h2>
                <p className="mt-5 text-sm font-light leading-relaxed text-muted-foreground">
                  Оставьте заявку, и я свяжусь с вами в течение дня, чтобы
                  обсудить детали и подобрать удобное время.
                </p>
              </div>
              <ul className="relative mt-10 space-y-4">
                {["Бесплатная консультация", "Индивидуальный подбор образа", "Гибкое расписание"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-light text-foreground">
                      <span className="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3.5" />
                      </span>
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Form */}
            <div className="p-8 md:p-10">
              {submitted ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Sparkles className="size-7" />
                  </span>
                  <h3 className="mt-6 font-serif text-3xl text-foreground">Спасибо!</h3>
                  <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-muted-foreground">
                    Ваша заявка отправлена. Я свяжусь с вами в ближайшее время,
                    чтобы подтвердить запись.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 rounded-full border border-border px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-gold"
                  >
                    Отправить ещё одну
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <Field label="Имя">
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Ваше имя"
                      className="form-input"
                    />
                  </Field>
                  <Field label="Телефон">
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+7 (___) ___-__-__"
                      className="form-input"
                    />
                  </Field>
                  <Field label="Дата">
                    <input type="date" name="date" required className="form-input" />
                  </Field>
                  <Field label="Тип услуги">
                    <select name="service" required defaultValue="" className="form-input">
                      <option value="" disabled>
                        Выберите услугу
                      </option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full bg-primary px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 hover:shadow-[0_20px_50px_-20px_rgba(150,70,80,0.7)]"
                  >
                    Отправить заявку
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  )
}
