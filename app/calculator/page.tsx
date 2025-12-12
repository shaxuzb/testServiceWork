"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Wind, CalculatorIcon, Home, Building2, Factory, Snowflake, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function CalculatorPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    serviceType: "",
    objectType: "",
    area: "",
    roomCount: "",
    additionalServices: [] as string[],
    name: "",
    phone: "",
  })
  const [calculatedPrice, setCalculatedPrice] = useState<number | null>(null)

  const handleServiceTypeChange = (type: string) => {
    setFormData({ ...formData, serviceType: type })
    setStep(2)
  }

  const handleObjectTypeChange = (type: string) => {
    setFormData({ ...formData, objectType: type })
    setStep(3)
  }

  const handleAreaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, area: e.target.value })
  }

  const handleRoomCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, roomCount: e.target.value })
  }

  const handleAdditionalServiceToggle = (service: string) => {
    const current = formData.additionalServices
    if (current.includes(service)) {
      setFormData({
        ...formData,
        additionalServices: current.filter((s) => s !== service),
      })
    } else {
      setFormData({
        ...formData,
        additionalServices: [...current, service],
      })
    }
  }

  const calculatePrice = () => {
    let basePrice = 0

    // Base price by service type
    if (formData.serviceType === "conditioning") {
      basePrice = 25000
    } else if (formData.serviceType === "ventilation") {
      basePrice = 45000
    } else if (formData.serviceType === "maintenance") {
      basePrice = 3500
    }

    // Multiply by area factor
    const area = Number.parseInt(formData.area) || 50
    const areaMultiplier = area / 50
    basePrice *= areaMultiplier

    // Add for room count
    const roomCount = Number.parseInt(formData.roomCount) || 1
    if (roomCount > 1) {
      basePrice += (roomCount - 1) * 15000
    }

    // Object type multiplier
    if (formData.objectType === "commercial") {
      basePrice *= 1.3
    } else if (formData.objectType === "industrial") {
      basePrice *= 1.8
    }

    // Additional services
    formData.additionalServices.forEach((service) => {
      if (service === "design") basePrice += 15000
      if (service === "installation") basePrice += 20000
      if (service === "warranty") basePrice += 5000
    })

    setCalculatedPrice(Math.round(basePrice))
    setStep(5)
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would normally send the data to your backend
    setStep(6)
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
            <Link href="/calculator" className="text-sm text-primary font-medium">
              Калькулятор
            </Link>
            <Link href="/about" className="text-sm hover:text-primary transition-colors">
              О нас
            </Link>
            <Link href="/blog" className="text-sm hover:text-primary transition-colors">
              Блог
            </Link>
            <Link href="/contact" className="text-sm hover:text-primary transition-colors">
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
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
              Калькулятор стоимости
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Рассчитайте стоимость проекта</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Узнайте предварительную стоимость установки климатической системы за 2 минуты
            </p>
          </div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <div
                    className={`rounded-full w-10 h-10 flex items-center justify-center font-semibold transition-colors ${
                      step >= s
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground border border-border"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 5 && (
                    <div className={`flex-1 h-1 mx-2 transition-colors ${step > s ? "bg-primary" : "bg-secondary"}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Услуга</span>
              <span>Объект</span>
              <span>Параметры</span>
              <span>Доп. услуги</span>
              <span>Результат</span>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Content */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Step 1: Service Type */}
            {step === 1 && (
              <div>
                <h3 className="text-3xl font-bold mb-8 text-center">Выберите тип услуги</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <Card
                    className="p-8 text-center cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                    onClick={() => handleServiceTypeChange("conditioning")}
                  >
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                      <Snowflake className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Кондиционирование</h4>
                    <p className="text-sm text-muted-foreground mb-4">Установка систем охлаждения и обогрева</p>
                    <p className="text-sm font-semibold text-primary">от 25 000 ₽</p>
                  </Card>

                  <Card
                    className="p-8 text-center cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                    onClick={() => handleServiceTypeChange("ventilation")}
                  >
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                      <Wind className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Вентиляция</h4>
                    <p className="text-sm text-muted-foreground mb-4">Монтаж вентиляционных систем</p>
                    <p className="text-sm font-semibold text-primary">от 45 000 ₽</p>
                  </Card>

                  <Card
                    className="p-8 text-center cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                    onClick={() => handleServiceTypeChange("maintenance")}
                  >
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                      <CalculatorIcon className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Обслуживание</h4>
                    <p className="text-sm text-muted-foreground mb-4">Чистка и ремонт оборудования</p>
                    <p className="text-sm font-semibold text-primary">от 3 500 ₽</p>
                  </Card>
                </div>
              </div>
            )}

            {/* Step 2: Object Type */}
            {step === 2 && (
              <div>
                <h3 className="text-3xl font-bold mb-8 text-center">Тип объекта</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <Card
                    className="p-8 text-center cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                    onClick={() => handleObjectTypeChange("residential")}
                  >
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                      <Home className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Жилой</h4>
                    <p className="text-sm text-muted-foreground">Квартиры, дома, коттеджи</p>
                  </Card>

                  <Card
                    className="p-8 text-center cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                    onClick={() => handleObjectTypeChange("commercial")}
                  >
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                      <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Коммерческий</h4>
                    <p className="text-sm text-muted-foreground">Офисы, магазины, рестораны</p>
                  </Card>

                  <Card
                    className="p-8 text-center cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                    onClick={() => handleObjectTypeChange("industrial")}
                  >
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                      <Factory className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Промышленный</h4>
                    <p className="text-sm text-muted-foreground">Склады, производства, цеха</p>
                  </Card>
                </div>
                <div className="mt-6 text-center">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Назад
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Parameters */}
            {step === 3 && (
              <div>
                <h3 className="text-3xl font-bold mb-8 text-center">Параметры объекта</h3>
                <Card className="p-8 max-w-2xl mx-auto">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Площадь помещения (м²) *</label>
                      <input
                        type="number"
                        value={formData.area}
                        onChange={handleAreaChange}
                        placeholder="Например: 50"
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                      <p className="text-xs text-muted-foreground">Укажите общую площадь</p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Количество комнат / зон *</label>
                      <input
                        type="number"
                        value={formData.roomCount}
                        onChange={handleRoomCountChange}
                        placeholder="Например: 3"
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                      <p className="text-xs text-muted-foreground">Сколько помещений нужно обслужить</p>
                    </div>

                    <div className="flex gap-4">
                      <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                        Назад
                      </Button>
                      <Button
                        onClick={() => setStep(4)}
                        className="flex-1"
                        disabled={!formData.area || !formData.roomCount}
                      >
                        Далее
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Step 4: Additional Services */}
            {step === 4 && (
              <div>
                <h3 className="text-3xl font-bold mb-4 text-center">Дополнительные услуги</h3>
                <p className="text-center text-muted-foreground mb-8">Выберите необходимые опции</p>
                <Card className="p-8 max-w-2xl mx-auto">
                  <div className="space-y-4">
                    <div
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        formData.additionalServices.includes("design")
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => handleAdditionalServiceToggle("design")}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {formData.additionalServices.includes("design") && (
                            <CheckCircle className="h-5 w-5 text-primary" />
                          )}
                          <div>
                            <h4 className="font-semibold">Проектирование</h4>
                            <p className="text-sm text-muted-foreground">Разработка индивидуального проекта</p>
                          </div>
                        </div>
                        <span className="font-semibold text-primary">+15 000 ₽</span>
                      </div>
                    </div>

                    <div
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        formData.additionalServices.includes("installation")
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => handleAdditionalServiceToggle("installation")}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {formData.additionalServices.includes("installation") && (
                            <CheckCircle className="h-5 w-5 text-primary" />
                          )}
                          <div>
                            <h4 className="font-semibold">Ускоренный монтаж</h4>
                            <p className="text-sm text-muted-foreground">Установка в течение 1 дня</p>
                          </div>
                        </div>
                        <span className="font-semibold text-primary">+20 000 ₽</span>
                      </div>
                    </div>

                    <div
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        formData.additionalServices.includes("warranty")
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => handleAdditionalServiceToggle("warranty")}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {formData.additionalServices.includes("warranty") && (
                            <CheckCircle className="h-5 w-5 text-primary" />
                          )}
                          <div>
                            <h4 className="font-semibold">Расширенная гарантия</h4>
                            <p className="text-sm text-muted-foreground">Дополнительно +2 года гарантии</p>
                          </div>
                        </div>
                        <span className="font-semibold text-primary">+5 000 ₽</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <Button variant="outline" onClick={() => setStep(3)} className="flex-1">
                      Назад
                    </Button>
                    <Button onClick={calculatePrice} className="flex-1">
                      Рассчитать стоимость
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {/* Step 5: Result */}
            {step === 5 && calculatedPrice && (
              <div>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center bg-primary/10 rounded-full w-20 h-20 mb-4">
                    <CalculatorIcon className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-3xl font-bold mb-2">Предварительная стоимость</h3>
                  <p className="text-muted-foreground">Расчет выполнен на основе введенных данных</p>
                </div>

                <Card className="p-8 max-w-2xl mx-auto mb-6">
                  <div className="text-center mb-6">
                    <div className="text-6xl font-bold text-primary mb-2">
                      {calculatedPrice.toLocaleString("ru-RU")} ₽
                    </div>
                    <p className="text-sm text-muted-foreground">Итоговая стоимость проекта</p>
                  </div>

                  <div className="border-t border-border pt-6 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Тип услуги:</span>
                      <span className="font-medium">
                        {formData.serviceType === "conditioning"
                          ? "Кондиционирование"
                          : formData.serviceType === "ventilation"
                            ? "Вентиляция"
                            : "Обслуживание"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Тип объекта:</span>
                      <span className="font-medium">
                        {formData.objectType === "residential"
                          ? "Жилой"
                          : formData.objectType === "commercial"
                            ? "Коммерческий"
                            : "Промышленный"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Площадь:</span>
                      <span className="font-medium">{formData.area} м²</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Количество комнат:</span>
                      <span className="font-medium">{formData.roomCount}</span>
                    </div>
                    {formData.additionalServices.length > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Доп. услуги:</span>
                        <span className="font-medium">{formData.additionalServices.length}</span>
                      </div>
                    )}
                  </div>
                </Card>

                <Card className="p-6 max-w-2xl mx-auto bg-secondary/50">
                  <h4 className="font-semibold mb-4 text-center">Получить точный расчет</h4>
                  <p className="text-sm text-muted-foreground text-center mb-6">
                    Оставьте контакты, и наш специалист подготовит детальную смету с учетом всех особенностей вашего
                    объекта
                  </p>
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Ваше имя"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div className="space-y-2">
                      <input
                        type="tel"
                        placeholder="Телефон"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div className="flex gap-4">
                      <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                        Новый расчет
                      </Button>
                      <Button type="submit" className="flex-1">
                        Получить смету
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </form>
                </Card>
              </div>
            )}

            {/* Step 6: Success */}
            {step === 6 && (
              <div className="text-center">
                <div className="inline-flex items-center justify-center bg-primary/10 rounded-full w-20 h-20 mb-6">
                  <CheckCircle className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Заявка отправлена!</h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Наш менеджер свяжется с вами в течение 15 минут для уточнения деталей и подготовки точной сметы
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={() => {
                      setStep(1)
                      setCalculatedPrice(null)
                      setFormData({
                        serviceType: "",
                        objectType: "",
                        area: "",
                        roomCount: "",
                        additionalServices: [],
                        name: "",
                        phone: "",
                      })
                    }}
                  >
                    Сделать новый расчет
                  </Button>
                  <Link href="/">
                    <Button variant="outline">На главную</Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Info Section */}
      {step < 6 && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-8 text-center">Что входит в стоимость</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6 text-center">
                  <CheckCircle className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Оборудование</h4>
                  <p className="text-sm text-muted-foreground">
                    Качественное оборудование от проверенных производителей
                  </p>
                </Card>
                <Card className="p-6 text-center">
                  <CheckCircle className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Монтаж</h4>
                  <p className="text-sm text-muted-foreground">Профессиональная установка и пусконаладочные работы</p>
                </Card>
                <Card className="p-6 text-center">
                  <CheckCircle className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Гарантия</h4>
                  <p className="text-sm text-muted-foreground">2 года гарантии на работы и оборудование</p>
                </Card>
              </div>
            </div>
          </div>
        </section>
      )}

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
