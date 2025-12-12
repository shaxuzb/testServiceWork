"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, Wind } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Wind className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-semibold text-xl text-balance">КлиматСервис</h1>
              <p className="text-xs text-muted-foreground">Монтаж и обслуживание</p>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/services" className="text-sm hover:text-primary transition-colors">
              Услуги
            </Link>
            <Link href="/projects" className="text-sm hover:text-primary transition-colors">
              Проекты
            </Link>
            <Link href="/calculator" className="text-sm hover:text-primary transition-colors">
              Калькулятор
            </Link>
            <Link href="/about" className="text-sm hover:text-primary transition-colors">
              О нас
            </Link>
            <Link href="/blog" className="text-sm hover:text-primary transition-colors">
              Блог
            </Link>
            <Link href="/contact" className="text-sm text-primary font-medium">
              Контакты
            </Link>
          </nav>
          <a href="tel:+74951234567">
            <Button size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Позвонить
            </Button>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-secondary/50 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">Контакты</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Свяжитесь с нами</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Мы всегда готовы ответить на ваши вопросы и помочь с выбором оптимального решения для вашего объекта
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto">
                <Phone className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Телефон</h3>
              <a href="tel:+74951234567" className="text-sm text-primary hover:underline">
                +7 (495) 123-45-67
              </a>
              <p className="text-xs text-muted-foreground mt-1">Звоните в любое время</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <a href="mailto:info@klimatservice.ru" className="text-sm text-primary hover:underline">
                info@klimatservice.ru
              </a>
              <p className="text-xs text-muted-foreground mt-1">Ответим в течение часа</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto">
                <MapPin className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Адрес</h3>
              <p className="text-sm text-muted-foreground">Москва, ул. Примерная, д. 1</p>
              <p className="text-xs text-muted-foreground mt-1">Офис и склад</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto">
                <Clock className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Режим работы</h3>
              <p className="text-sm text-muted-foreground">Пн-Пт: 9:00 - 20:00</p>
              <p className="text-xs text-muted-foreground mt-1">Сб-Вс: 10:00 - 18:00</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h3 className="text-3xl font-bold mb-6">Оставьте заявку</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Заполните форму, и наш специалист свяжется с вами в течение 15 минут для уточнения деталей
              </p>

              <Card className="p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                      <MessageSquare className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Спасибо за заявку!</h4>
                    <p className="text-muted-foreground">Мы свяжемся с вами в ближайшее время</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Ваше имя *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Иван Петров"
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Телефон *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+7 (___) ___-__-__"
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@mail.ru"
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="service" className="text-sm font-medium">
                        Интересующая услуга
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Выберите услугу</option>
                        <option value="conditioning">Установка кондиционера</option>
                        <option value="ventilation">Монтаж вентиляции</option>
                        <option value="maintenance">Обслуживание</option>
                        <option value="repair">Ремонт</option>
                        <option value="consultation">Консультация</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Сообщение
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Расскажите подробнее о вашем проекте или задайте вопрос..."
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>Отправка...</>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Отправить заявку
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      Нажимая кнопку, вы соглашаетесь с{" "}
                      <a href="#" className="text-primary hover:underline">
                        политикой конфиденциальности
                      </a>
                    </p>
                  </form>
                )}
              </Card>
            </div>

            {/* Map and Additional Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold mb-6">Как нас найти</h3>
                <Card className="overflow-hidden">
                  <div className="bg-secondary/50 h-96 flex items-center justify-center relative">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2244.5916665991644!2d37.61756831592427!3d55.75396998055534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54a50b315e573%3A0xa886bf5a3d9b2e68!2z0JrRgNC10LzQu9GM!5e0!3m2!1sru!2sru!4v1234567890123!5m2!1sru!2sru"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-1">Офис и склад</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Москва, ул. Примерная, д. 1, офис 101
                          <br />5 минут от метро "Примерная"
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="p-6">
                <h4 className="font-semibold mb-4">Дополнительные контакты</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium mb-1">Отдел продаж</p>
                      <a href="tel:+74951234567" className="text-sm text-primary hover:underline">
                        +7 (495) 123-45-67
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium mb-1">Служба поддержки 24/7</p>
                      <a href="tel:+74951234568" className="text-sm text-primary hover:underline">
                        +7 (495) 123-45-68
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium mb-1">Коммерческие вопросы</p>
                      <a href="mailto:sales@klimatservice.ru" className="text-sm text-primary hover:underline">
                        sales@klimatservice.ru
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium mb-1">Техническая поддержка</p>
                      <a href="mailto:support@klimatservice.ru" className="text-sm text-primary hover:underline">
                        support@klimatservice.ru
                      </a>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <h4 className="font-semibold mb-3">Экстренный выезд</h4>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Круглосуточная аварийная служба для экстренных случаев. Выезд специалиста в течение 2 часов.
                </p>
                <a href="tel:+74951234569">
                  <Button className="w-full">
                    <Phone className="h-4 w-4 mr-2" />
                    +7 (495) 123-45-69
                  </Button>
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-8 text-center">Часто задаваемые вопросы</h3>
            <div className="space-y-4">
              <Card className="p-6">
                <h4 className="font-semibold mb-2">Какие районы Москвы вы обслуживаете?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Мы работаем по всей Москве и Московской области в радиусе 50 км от МКАД. Выезд на замеры бесплатный.
                </p>
              </Card>

              <Card className="p-6">
                <h4 className="font-semibold mb-2">Сколько стоит выезд специалиста?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Выезд специалиста для замеров и консультации бесплатный в пределах МКАД. За МКАД стоимость
                  рассчитывается индивидуально.
                </p>
              </Card>

              <Card className="p-6">
                <h4 className="font-semibold mb-2">Как быстро можно сделать монтаж?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Стандартная установка сплит-системы занимает 1 день. Более сложные системы - от 2 до 5 дней в
                  зависимости от объема работ.
                </p>
              </Card>

              <Card className="p-6">
                <h4 className="font-semibold mb-2">Какая гарантия на оборудование и работы?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  На оборудование - гарантия производителя от 1 до 5 лет. На монтажные работы - 2 года. В течение
                  гарантийного срока обслуживание бесплатное.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Wind className="h-6 w-6 text-primary" />
                <span className="font-semibold text-lg">КлиматСервис</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Профессиональные решения для вашего комфорта
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Услуги</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                    Кондиционирование
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                    Вентиляция
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                    Обслуживание
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Компания</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                    О нас
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-muted-foreground hover:text-primary transition-colors">
                    Проекты
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                    Контакты
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Контакты</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="tel:+74951234567" className="hover:text-primary transition-colors">
                    +7 (495) 123-45-67
                  </a>
                </li>
                <li>
                  <a href="mailto:info@klimatservice.ru" className="hover:text-primary transition-colors">
                    info@klimatservice.ru
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center">
            <p className="text-sm text-muted-foreground">© 2025 КлиматСервис. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
