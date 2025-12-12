import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Wind,
  Snowflake,
  Settings,
  CheckCircle,
  ArrowRight,
  Home,
  Building2,
  Factory,
  Wrench,
  Droplets,
  Fan,
  Thermometer,
} from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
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
            <Link href="/services" className="text-sm text-primary font-medium">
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
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">Наши услуги</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Полный спектр услуг по климатическим системам
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              От проектирования до сервисного обслуживания - предоставляем комплексные решения для создания идеального
              микроклимата
            </p>
          </div>
        </div>
      </section>

      {/* Conditioning Services */}
      <section id="conditioning" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-start gap-4 mb-8">
            <div className="bg-primary/10 rounded-lg w-14 h-14 flex items-center justify-center shrink-0">
              <Snowflake className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Кондиционирование</h3>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
                Профессиональная установка кондиционеров всех типов с гарантией качества и официальной поддержкой
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">Настенные сплит-системы</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Идеальное решение для квартир, домов и небольших офисов
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Мощность от 2 до 7 кВт</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Инверторные технологии</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Режимы охлаждения и обогрева</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 25 000 ₽</span>
                <span className="text-sm text-muted-foreground">с установкой</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">Мульти-сплит системы</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Несколько внутренних блоков на один наружный - экономия места
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>До 5 внутренних блоков</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Независимое управление</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Компактный наружный блок</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 65 000 ₽</span>
                <span className="text-sm text-muted-foreground">с установкой</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">Кассетные кондиционеры</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Монтаж в подвесной потолок - незаметны и эффективны
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Равномерное распределение воздуха</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Для помещений до 100 м²</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>4-сторонний обдув</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 85 000 ₽</span>
                <span className="text-sm text-muted-foreground">с установкой</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">Канальные кондиционеры</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Скрытая установка для больших площадей
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Полностью скрытая установка</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Зонирование помещений</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Подмес свежего воздуха</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 95 000 ₽</span>
                <span className="text-sm text-muted-foreground">с установкой</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">VRF/VRV системы</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Мультизональные системы для крупных объектов
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>До 64 внутренних блоков</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Максимальная эффективность</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Централизованное управление</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 350 000 ₽</span>
                <span className="text-sm text-muted-foreground">под ключ</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">Напольно-потолочные</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Универсальная установка на пол или потолок
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Два варианта монтажа</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Мощный воздушный поток</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Для больших помещений</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 55 000 ₽</span>
                <span className="text-sm text-muted-foreground">с установкой</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Ventilation Services */}
      <section id="ventilation" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-start gap-4 mb-8">
            <div className="bg-primary/10 rounded-lg w-14 h-14 flex items-center justify-center shrink-0">
              <Wind className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Вентиляция</h3>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
                Проектирование и монтаж вентиляционных систем любой сложности с учетом всех норм и стандартов
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6">
              <Fan className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">Приточная вентиляция</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Система подачи свежего воздуха с фильтрацией и подогревом
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Многоступенчатая фильтрация</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Подогрев в холодное время</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Регулировка производительности</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 45 000 ₽</span>
                <span className="text-sm text-muted-foreground">под ключ</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <Wind className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">Приточно-вытяжная</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Сбалансированная система притока и удаления воздуха
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Приток и вытяжка в одной системе</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Автоматическая балансировка</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Управление через приложение</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 75 000 ₽</span>
                <span className="text-sm text-muted-foreground">под ключ</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <Thermometer className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">С рекуперацией тепла</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Экономия до 70% энергии на подогрев приточного воздуха
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Рекуперация до 90% тепла</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Снижение затрат на отопление</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Окупаемость 3-5 лет</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 120 000 ₽</span>
                <span className="text-sm text-muted-foreground">под ключ</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <Building2 className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">Промышленная вентиляция</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Мощные системы для производственных помещений
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Высокая производительность</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Удаление загрязнений</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Соответствие СНиП</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 250 000 ₽</span>
                <span className="text-sm text-muted-foreground">под ключ</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <Home className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">Бытовые рекуператоры</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Компактные системы для квартир и небольших домов
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Простой монтаж</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Низкое энергопотребление</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Бесшумная работа</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 35 000 ₽</span>
                <span className="text-sm text-muted-foreground">с установкой</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <Factory className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">Местная вытяжка</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Локальное удаление загрязненного воздуха
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Кухонные вытяжки</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Санузлы и ванные комнаты</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Технические помещения</span>
                </li>
              </ul>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 15 000 ₽</span>
                <span className="text-sm text-muted-foreground">с установкой</span>
              </div>
              <Link href="/contact">
                <Button className="w-full">Заказать</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Maintenance Services */}
      <section id="maintenance" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-start gap-4 mb-8">
            <div className="bg-primary/10 rounded-lg w-14 h-14 flex items-center justify-center shrink-0">
              <Settings className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Обслуживание и ремонт</h3>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
                Продлите срок службы оборудования с нашими услугами технического обслуживания и экстренного ремонта
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6">
              <Droplets className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">Чистка систем</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Профессиональная чистка внутренних и наружных блоков
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 3 500 ₽</span>
              </div>
              <Link href="/contact">
                <Button variant="outline" className="w-full bg-transparent">
                  Заказать
                </Button>
              </Link>
            </Card>

            <Card className="p-6">
              <Wrench className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">Диагностика</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Выявление неисправностей с современным оборудованием
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 2 000 ₽</span>
              </div>
              <Link href="/contact">
                <Button variant="outline" className="w-full bg-transparent">
                  Заказать
                </Button>
              </Link>
            </Card>

            <Card className="p-6">
              <Snowflake className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">Заправка фреоном</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Дозаправка и полная замена хладагента
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 2 500 ₽</span>
              </div>
              <Link href="/contact">
                <Button variant="outline" className="w-full bg-transparent">
                  Заказать
                </Button>
              </Link>
            </Card>

            <Card className="p-6">
              <Settings className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-3">Ремонт</h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Устранение неисправностей любой сложности
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">от 1 500 ₽</span>
              </div>
              <Link href="/contact">
                <Button variant="outline" className="w-full bg-transparent">
                  Заказать
                </Button>
              </Link>
            </Card>
          </div>

          <Card className="p-8 mt-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <h4 className="text-2xl font-semibold mb-4">Договоры на обслуживание</h4>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Заключите договор на регулярное обслуживание и получите выгодные условия и приоритетную поддержку
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h5 className="font-semibold mb-2">Базовый</h5>
                <div className="text-2xl font-bold text-primary mb-2">12 000 ₽/год</div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• 2 визита в год</li>
                  <li>• Чистка и диагностика</li>
                  <li>• Скидка 10% на ремонт</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-2">Стандартный</h5>
                <div className="text-2xl font-bold text-primary mb-2">18 000 ₽/год</div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• 4 визита в год</li>
                  <li>• Полное ТО</li>
                  <li>• Скидка 15% на ремонт</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-2">Премиум</h5>
                <div className="text-2xl font-bold text-primary mb-2">30 000 ₽/год</div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Безлимитные визиты</li>
                  <li>• Приоритетная поддержка 24/7</li>
                  <li>• Скидка 20% на ремонт</li>
                </ul>
              </div>
            </div>
            <div className="mt-6">
              <Link href="/contact">
                <Button size="lg">
                  Оформить договор
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Нужна консультация?</h3>
            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              Наши специалисты помогут подобрать оптимальное решение и рассчитают точную стоимость
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto">
                  <Phone className="h-4 w-4 mr-2" />
                  Заказать консультацию
                </Button>
              </Link>
              <Link href="/calculator">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Рассчитать стоимость
                </Button>
              </Link>
            </div>
          </Card>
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
                  <a href="#conditioning" className="text-muted-foreground hover:text-primary transition-colors">
                    Кондиционирование
                  </a>
                </li>
                <li>
                  <a href="#ventilation" className="text-muted-foreground hover:text-primary transition-colors">
                    Вентиляция
                  </a>
                </li>
                <li>
                  <a href="#maintenance" className="text-muted-foreground hover:text-primary transition-colors">
                    Обслуживание
                  </a>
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
