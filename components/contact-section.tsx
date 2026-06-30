import { Camera, MessageCircle, Phone, Send, MapPin } from "lucide-react"
import { Reveal } from "@/components/reveal"

const contacts = [
  { icon: Camera, label: "Instagram", value: "@maison.lumiere", href: "#" },
  { icon: MessageCircle, label: "WhatsApp", value: "+7 (900) 123-45-67", href: "#" },
  { icon: Send, label: "Telegram", value: "@maison_lumiere", href: "#" },
  { icon: Phone, label: "Телефон", value: "+7 (900) 123-45-67", href: "tel:+79001234567" },
]

export function ContactSection() {
  return (
    <section id="contacts" className="relative bg-secondary/40 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-5 flex items-center justify-center gap-3 text-xs font-light uppercase tracking-[0.35em] text-muted-foreground">
            <span className="h-px w-10 bg-gold" />
            Контакты
            <span className="h-px w-10 bg-gold" />
          </p>
          <h2 className="font-serif text-4xl font-light leading-tight text-foreground text-balance md:text-5xl">
            Давайте <span className="italic text-primary">познакомимся</span>
          </h2>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm font-light text-muted-foreground">
            <MapPin className="size-4 text-gold" />
            Студия красоты, ул. Тверская 15, Москва
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map((contact, i) => (
            <Reveal key={contact.label} delay={i * 100}>
              <a
                href={contact.href}
                className="group flex h-full flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_30px_70px_-40px_rgba(150,80,90,0.5)]"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <contact.icon className="size-6" />
                </span>
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {contact.label}
                  </p>
                  <p className="mt-1 font-serif text-lg text-foreground">{contact.value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-8">
        <div className="flex flex-col items-center leading-none md:items-start">
          <span className="font-serif text-xl font-semibold tracking-[0.25em] text-foreground">
            MAISON
          </span>
          <span className="text-[0.6rem] font-light tracking-[0.5em] text-gold">
            LUMIÈRE
          </span>
        </div>
        <p className="text-xs font-light tracking-wide text-muted-foreground">
          © {new Date().getFullYear()} Maison Lumière. Все права защищены.
        </p>
        <div className="flex gap-5 text-muted-foreground">
          <a href="#" aria-label="Instagram" className="transition-colors hover:text-primary">
            <Camera className="size-5" />
          </a>
          <a href="#" aria-label="Telegram" className="transition-colors hover:text-primary">
            <Send className="size-5" />
          </a>
          <a href="#" aria-label="WhatsApp" className="transition-colors hover:text-primary">
            <MessageCircle className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
