import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Wind,
  MapPin,
  Calendar,
  Building2,
  Home,
  Factory,
  Star,
  ArrowRight,
  CheckCircle,
  Users,
} from "lucide-react"
import Link from "next/link"

export default function ProjectsPage() {
  const projects = [
    {
      title: "Торговый центр 'Европа'",
      category: "Коммерция",
      location: "Москва, МКАД",
      area: "5000 м²",
      year: "2024",
      description:
        "Комплексное оснащение торгового центра современными системами кондиционирования и вентиляции. Установлены VRV-системы для всех этажей и мощная приточно-вытяжная вентиляция.",
      features: [
        "20 внутренних блоков VRV",
        "Центральная приточная установка",
        "Система управления BMS",
        "Круглосуточный мониторинг",
      ],
      image: "large modern shopping mall hvac installation",
    },
    {
      title: "Жилой комплекс 'Панорама'",
      category: "Жилой комплекс",
      location: "Москва, Юго-Запад",
      area: "150 квартир",
      year: "2024",
      description:
        "Установка сплит-систем в 150 квартирах премиум-класса с индивидуальным подбором оборудования под каждую планировку. Полное гарантийное обслуживание.",
      features: [
        "150 настенных сплит-систем",
        "Инверторные технологии",
        "Энергоэффективность класса A++",
        "Бесшумная работа",
      ],
      image: "modern luxury apartment building hvac units",
    },
    {
      title: "Офис IT-компании 'TechSpace'",
      category: "Офис",
      location: "Москва Сити",
      area: "800 м²",
      year: "2024",
      description:
        "Создание комфортного микроклимата в современном офисе открытой планировки. Скрытая канальная система с зонированием и интеграцией с умным домом.",
      features: [
        "Канальное кондиционирование",
        "Зональное управление",
        "Интеграция со смарт-системой",
        "Рекуперация тепла",
      ],
      image: "modern open plan office air conditioning",
    },
    {
      title: "Ресторан 'Премьер'",
      category: "Общепит",
      location: "Москва, Центр",
      area: "300 м²",
      year: "2023",
      description:
        "Мощная система вентиляции для кухни ресторана с локальными вытяжками над рабочими зонами. Система кондиционирования зала с учетом высокой посещаемости.",
      features: [
        "Промышленная вытяжка кухни",
        "Кондиционирование зала",
        "Система очистки воздуха",
        "Контроль влажности",
      ],
      image: "restaurant commercial kitchen ventilation system",
    },
    {
      title: "Производственный цех",
      category: "Промышленность",
      location: "МО, Подольск",
      area: "2000 м²",
      year: "2023",
      description:
        "Промышленная вентиляция производственного цеха с высокими потолками. Система удаления пыли и подача свежего воздуха по всему периметру помещения.",
      features: [
        "Промышленные вентиляторы",
        "Система фильтрации",
        "Распределенная подача воздуха",
        "Автоматическая регулировка",
      ],
      image: "industrial factory ventilation system ceiling",
    },
    {
      title: "Фитнес-центр 'Атлант'",
      category: "Спорт",
      location: "Москва, Север",
      area: "1200 м²",
      year: "2023",
      description:
        "Мощная вентиляция для спортивного зала с повышенными требованиями к воздухообмену. Кондиционирование зон для групповых занятий и кардио.",
      features: ["Усиленная вентиляция", "Кондиционирование 5 зон", "Осушение воздуха", "Бактерицидная обработка"],
      image: "modern fitness gym air conditioning ventilation",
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
            <Link href="/projects" className="text-sm text-primary font-medium">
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
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
              Портфолио работ
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Реализованные проекты</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              За 10 лет работы мы выполнили более 1500 проектов различной сложности - от квартир до крупных коммерческих
              объектов
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">1500+</div>
              <div className="text-sm text-muted-foreground">Завершенных проектов</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">10</div>
              <div className="text-sm text-muted-foreground">Лет на рынке</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Довольных клиентов</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Поддержка клиентов</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-secondary/30 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            <Button variant="default" size="sm">
              Все проекты
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent">
              <Home className="h-4 w-4 mr-2" />
              Жилые
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent">
              <Building2 className="h-4 w-4 mr-2" />
              Коммерческие
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent">
              <Factory className="h-4 w-4 mr-2" />
              Промышленные
            </Button>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <Card key={i} className="overflow-hidden hover:shadow-xl transition-all group">
                <div className="relative overflow-hidden">
                  <img
                    src={`/project-${i + 1}.jpg?height=400&width=600&query=${project.image}`}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 right-4 bg-background/90 text-foreground backdrop-blur">
                    {project.category}
                  </Badge>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Building2 className="h-4 w-4" />
                      {project.area}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {project.year}
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Основные особенности:</h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {project.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-1 text-sm text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary" />
                    ))}
                    <span className="ml-2 text-muted-foreground">5.0 / 5.0</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Как мы работаем</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Прозрачный процесс от заявки до сдачи объекта
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-2">1</div>
              <h4 className="font-semibold mb-2">Заявка</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Связываетесь с нами любым удобным способом
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-2">2</div>
              <h4 className="font-semibold mb-2">Выезд</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Бесплатный выезд инженера на объект для замеров
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-2">3</div>
              <h4 className="font-semibold mb-2">Монтаж</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Профессиональная установка в согласованные сроки
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-2">4</div>
              <h4 className="font-semibold mb-2">Гарантия</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">Гарантия 2 года и бесплатное обслуживание</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center max-w-3xl mx-auto bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Начните свой проект</h3>
            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              Получите бесплатную консультацию и расчет стоимости вашего проекта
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
                  <ArrowRight className="h-4 w-4 ml-2" />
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
