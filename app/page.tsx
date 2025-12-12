import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Mail,
  MapPin,
  Wind,
  Snowflake,
  Settings,
  CheckCircle,
  Award,
  Users,
  Clock,
  Shield,
  Zap,
  ThermometerSnowflake,
  Building2,
  Home,
  Factory,
  Star,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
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
      <section className="py-20 md:py-32 bg-gradient-to-br from-secondary/50 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                Работаем с 2014 года
              </Badge>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
                Профессиональные климатические системы для вашего комфорта
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
                Полный цикл услуг: проектирование, монтаж, обслуживание систем вентиляции и кондиционирования для жилых
                и коммерческих объектов любой сложности.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    Получить консультацию
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/calculator">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                    Рассчитать стоимость
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-10">
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">10+</div>
                  <div className="text-sm text-muted-foreground">Лет опыта</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">1500+</div>
                  <div className="text-sm text-muted-foreground">Проектов</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">98%</div>
                  <div className="text-sm text-muted-foreground">Довольных клиентов</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/modern-air-conditioning-unit-on-building-wall-prof.jpg"
                alt="Профессиональная установка климатического оборудования"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-xl border border-border max-w-xs">
                <div className="flex items-center gap-3 mb-2">
                  <Award className="h-8 w-8 text-primary" />
                  <div>
                    <div className="font-semibold">Гарантия качества</div>
                    <div className="text-sm text-muted-foreground">2 года на все работы</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Почему мы?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Комплексный подход и высокое качество на каждом этапе работы
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 hover:shadow-lg transition-all hover:scale-105">
              <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Опытные специалисты</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Команда сертифицированных инженеров с опытом работы более 10 лет
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all hover:scale-105">
              <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Гарантия 2 года</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Официальная гарантия на все работы и оборудование с бесплатным сервисом
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all hover:scale-105">
              <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Быстрый монтаж</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Установка систем за 1-3 дня в зависимости от сложности проекта
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all hover:scale-105">
              <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Энергоэффективность</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Современные системы с низким энергопотреблением и высокой эффективностью
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Наши услуги</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Полный спектр услуг по установке и обслуживанию климатического оборудования
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-8 hover:shadow-lg transition-all group">
              <div className="bg-primary/10 rounded-lg w-14 h-14 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Snowflake className="h-7 w-7 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Кондиционирование</h4>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Установка и монтаж кондиционеров любой сложности для жилых и коммерческих помещений
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Настенные сплит-системы</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Мульти-сплит системы</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Кассетные и канальные кондиционеры</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>VRF/VRV системы</span>
                </li>
              </ul>
              <Link href="/services#conditioning">
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                >
                  Подробнее <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-all group">
              <div className="bg-primary/10 rounded-lg w-14 h-14 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Wind className="h-7 w-7 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Вентиляция</h4>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Проектирование и монтаж систем вентиляции с индивидуальным подходом к каждому объекту
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Приточно-вытяжная вентиляция</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Системы с рекуперацией тепла</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Канальная вентиляция</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Промышленная вентиляция</span>
                </li>
              </ul>
              <Link href="/services#ventilation">
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                >
                  Подробнее <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-all group">
              <div className="bg-primary/10 rounded-lg w-14 h-14 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Settings className="h-7 w-7 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Обслуживание</h4>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Регулярное техническое обслуживание и экстренный ремонт климатического оборудования
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Чистка и дезинфекция систем</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Заправка хладагентом</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Диагностика и ремонт</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Договоры на обслуживание</span>
                </li>
              </ul>
              <Link href="/services#maintenance">
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                >
                  Подробнее <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </Card>
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button size="lg">
                Все услуги и цены
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Project Types Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Типы объектов</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Реализуем проекты любой сложности для различных типов помещений
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                <Home className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Жилые помещения</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Квартиры, дома, коттеджи - создаем комфортный микроклимат для вашей семьи
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                <Building2 className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Коммерческие объекты</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Офисы, магазины, рестораны - профессиональные решения для бизнеса
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                <Factory className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Промышленные объекты</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Склады, производства, ангары - мощные промышленные системы
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Preview Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Реализованные проекты</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Примеры наших работ - от квартир до крупных коммерческих объектов
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: "Торговый центр 'Европа'",
                type: "Коммерция",
                area: "5000 м²",
                image: "large shopping mall modern hvac system interior",
              },
              {
                title: "Жилой комплекс 'Панорама'",
                type: "Жилой комплекс",
                area: "150 квартир",
                image: "modern apartment building hvac installation",
              },
              {
                title: "Офис IT-компании",
                type: "Офис",
                area: "800 м²",
                image: "modern office space air conditioning system",
              },
            ].map((project, i) => (
              <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="relative overflow-hidden">
                  <img
                    src={`/.jpg?height=300&width=400&query=${project.image}`}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 right-4 bg-background/90 text-foreground">{project.type}</Badge>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold mb-2 text-lg">{project.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">Площадь: {project.area}</p>
                  <div className="flex items-center gap-1 text-sm text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary" />
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/projects">
              <Button size="lg" variant="outline">
                Все проекты
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Calculator CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <ThermometerSnowflake className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Рассчитайте стоимость прямо сейчас</h3>
            <p className="text-lg mb-8 opacity-90 leading-relaxed">
              Воспользуйтесь нашим онлайн-калькулятором и получите предварительную смету за 2 минуты
            </p>
            <Link href="/calculator">
              <Button size="lg" variant="secondary" className="text-primary">
                Открыть калькулятор
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Отзывы клиентов</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">Что говорят о нас наши клиенты</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Михаил Соколов",
                role: "Владелец ресторана",
                text: "Установили мощную систему вентиляции на кухне. Работают быстро и профессионально, все сделано качественно. Рекомендую!",
              },
              {
                name: "Елена Петрова",
                role: "Собственник квартиры",
                text: "Монтировали кондиционер в новой квартире. Ребята молодцы - чисто, аккуратно, все объяснили. Гарантия 2 года, это важно.",
              },
              {
                name: "Дмитрий Волков",
                role: "Управляющий офисом",
                text: "Обслуживаем наш офис уже 3 года. Регулярная чистка, профилактика - все по графику. Надежная компания с адекватными ценами.",
              },
            ].map((testimonial, i) => (
              <Card key={i} className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4 text-muted-foreground">"{testimonial.text}"</p>
                <div className="border-t border-border pt-4">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Готовы начать?</h3>
            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              Оставьте заявку и получите бесплатную консультацию специалиста. Выезд на объект - бесплатно!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto">
                  <Phone className="h-4 w-4 mr-2" />
                  Заказать звонок
                </Button>
              </Link>
              <a href="tel:+74951234567">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  +7 (495) 123-45-67
                </Button>
              </a>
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
                Профессиональные решения для вашего комфорта. Работаем по Москве и Московской области.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Услуги</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/services#conditioning"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Кондиционирование
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#ventilation"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Вентиляция
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#maintenance"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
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
                  <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                    Блог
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
                <li className="flex items-start gap-2">
                  <Phone className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <a href="tel:+74951234567" className="hover:text-primary transition-colors">
                    +7 (495) 123-45-67
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <a href="mailto:info@klimatservice.ru" className="hover:text-primary transition-colors">
                    info@klimatservice.ru
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">Москва, ул. Примерная, д. 1</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2025 КлиматСервис. Все права защищены.</p>
            <div className="flex gap-4 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Политика конфиденциальности
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Договор оферты
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
