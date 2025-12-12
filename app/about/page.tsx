import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Wind, Award, Target, TrendingUp, Shield, CheckCircle, Heart, Lightbulb, Handshake } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const team = [
    {
      name: "Алексей Морозов",
      role: "Генеральный директор",
      experience: "15 лет в HVAC",
      image: "professional businessman director portrait",
    },
    {
      name: "Дмитрий Волков",
      role: "Главный инженер",
      experience: "12 лет опыта",
      image: "engineer technician professional portrait",
    },
    {
      name: "Сергей Кузнецов",
      role: "Руководитель монтажа",
      experience: "10 лет опыта",
      image: "construction manager professional portrait",
    },
    {
      name: "Елена Соколова",
      role: "Менеджер по работе с клиентами",
      experience: "8 лет опыта",
      image: "customer service manager professional portrait",
    },
  ]

  const achievements = [
    {
      year: "2014",
      title: "Основание компании",
      description: "Начало работы с частными клиентами",
    },
    {
      year: "2016",
      title: "Расширение",
      description: "Выход на коммерческий рынок",
    },
    {
      year: "2019",
      title: "Сертификация",
      description: "Получение официальных сертификатов",
    },
    {
      year: "2021",
      title: "1000 проектов",
      description: "Завершен тысячный проект",
    },
    {
      year: "2023",
      title: "Промышленные решения",
      description: "Запуск направления промышленных систем",
    },
    {
      year: "2025",
      title: "Лидеры рынка",
      description: "Топ-5 компаний Москвы",
    },
  ]

  const values = [
    {
      icon: Shield,
      title: "Надежность",
      description: "Гарантируем качество на каждом этапе работы и несем ответственность за результат",
    },
    {
      icon: Heart,
      title: "Забота о клиентах",
      description: "Индивидуальный подход и внимание к потребностям каждого заказчика",
    },
    {
      icon: Lightbulb,
      title: "Инновации",
      description: "Используем передовые технологии и современное оборудование",
    },
    {
      icon: Handshake,
      title: "Честность",
      description: "Прозрачное ценообразование без скрытых платежей и доплат",
    },
  ]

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
            <Link href="/about" className="text-sm text-primary font-medium">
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
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">О компании</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Профессионалы климатических систем с 2014 года
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Мы создаем комфортный микроклимат для жизни и работы, используя передовые технологии и многолетний опыт
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <div className="bg-primary/10 rounded-lg w-14 h-14 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Наша миссия</h3>
              <p className="text-muted-foreground leading-relaxed">
                Обеспечивать комфортные и здоровые условия для жизни и работы наших клиентов через профессиональные
                климатические решения. Мы стремимся к тому, чтобы каждый проект превосходил ожидания заказчика по
                качеству и срокам выполнения.
              </p>
            </Card>

            <Card className="p-8">
              <div className="bg-primary/10 rounded-lg w-14 h-14 flex items-center justify-center mb-6">
                <TrendingUp className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Наше видение</h3>
              <p className="text-muted-foreground leading-relaxed">
                Стать ведущей компанией в сфере климатических систем в Москве и Московской области, известной своим
                безупречным качеством, инновационным подходом и высоким уровнем сервиса. Мы развиваемся вместе с
                технологиями и потребностями наших клиентов.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Наши ценности</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Принципы, которыми мы руководствуемся в работе
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <Card key={i} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-3">{value.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Наши достижения</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">Цифры, которые говорят о нас</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-lg p-6 mb-4">
                <div className="text-5xl font-bold text-primary mb-2">10+</div>
                <div className="text-sm text-muted-foreground">Лет опыта</div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Работаем с климатическим оборудованием с 2014 года
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 rounded-lg p-6 mb-4">
                <div className="text-5xl font-bold text-primary mb-2">1500+</div>
                <div className="text-sm text-muted-foreground">Завершенных проектов</div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                От квартир до крупных коммерческих объектов
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 rounded-lg p-6 mb-4">
                <div className="text-5xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Специалистов</div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">Команда профессионалов своего дела</p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 rounded-lg p-6 mb-4">
                <div className="text-5xl font-bold text-primary mb-2">98%</div>
                <div className="text-sm text-muted-foreground">Довольных клиентов</div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">Высокая оценка качества наших услуг</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">История развития</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              От небольшой компании до лидеров рынка
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {achievements.map((achievement, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="shrink-0">
                    <div className="bg-primary text-primary-foreground rounded-full w-20 h-20 flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform">
                      {achievement.year}
                    </div>
                  </div>
                  <Card className="flex-1 p-6 group-hover:shadow-lg transition-shadow">
                    <h4 className="text-xl font-semibold mb-2">{achievement.title}</h4>
                    <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Наша команда</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Профессионалы, которые делают нашу компанию лучшей
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="relative overflow-hidden">
                  <img
                    src={`/team-${i + 1}.jpg?height=300&width=300&query=${member.image}`}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h4 className="text-lg font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.experience}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Сертификаты и лицензии</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Официальные подтверждения нашей квалификации
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Лицензия МЧС</h4>
              <p className="text-sm text-muted-foreground">На монтаж и обслуживание систем</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="font-semibold mb-2">ISO 9001</h4>
              <p className="text-sm text-muted-foreground">Система менеджмента качества</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Партнеры брендов</h4>
              <p className="text-sm text-muted-foreground">Официальные дилеры ведущих производителей</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Почему выбирают нас</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Преимущества работы с КлиматСервис
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6">
              <CheckCircle className="h-8 w-8 text-primary mb-4" />
              <h4 className="font-semibold mb-2">Опытная команда</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                50+ сертифицированных специалистов с многолетним опытом работы
              </p>
            </Card>

            <Card className="p-6">
              <CheckCircle className="h-8 w-8 text-primary mb-4" />
              <h4 className="font-semibold mb-2">Качественное оборудование</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Работаем только с проверенными брендами и даем гарантию производителя
              </p>
            </Card>

            <Card className="p-6">
              <CheckCircle className="h-8 w-8 text-primary mb-4" />
              <h4 className="font-semibold mb-2">Гарантия 2 года</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Официальная гарантия на все работы и бесплатное обслуживание
              </p>
            </Card>

            <Card className="p-6">
              <CheckCircle className="h-8 w-8 text-primary mb-4" />
              <h4 className="font-semibold mb-2">Быстрый монтаж</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Установка систем за 1-3 дня без ущерба качеству работ
              </p>
            </Card>

            <Card className="p-6">
              <CheckCircle className="h-8 w-8 text-primary mb-4" />
              <h4 className="font-semibold mb-2">Прозрачные цены</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Фиксированная стоимость без скрытых платежей и доплат
              </p>
            </Card>

            <Card className="p-6">
              <CheckCircle className="h-8 w-8 text-primary mb-4" />
              <h4 className="font-semibold mb-2">Поддержка 24/7</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Круглосуточная техническая поддержка и экстренный выезд
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Присоединяйтесь к нашим клиентам</h3>
            <p className="text-lg mb-8 opacity-90 leading-relaxed">
              Более 1500 довольных клиентов доверили нам создание комфортного климата
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  <Phone className="h-4 w-4 mr-2" />
                  Связаться с нами
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  Наши проекты
                </Button>
              </Link>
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
