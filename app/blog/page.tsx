import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Wind, Calendar, User, Clock, ArrowRight, Search } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  const articles = [
    {
      id: 1,
      title: "Как выбрать кондиционер для квартиры: полное руководство 2025",
      excerpt:
        "Подробный гайд по выбору кондиционера с учетом площади помещения, энергоэффективности и дополнительных функций. Разбираем все типы систем и их преимущества.",
      category: "Кондиционирование",
      author: "Алексей Морозов",
      date: "15 января 2025",
      readTime: "8 мин",
      image: "modern air conditioner selection guide illustration",
    },
    {
      id: 2,
      title: "Приточная вентиляция с рекуперацией: экономия до 70% на отоплении",
      excerpt:
        "Разбираем принцип работы систем с рекуперацией тепла, их преимущества и реальную окупаемость. Примеры расчетов и отзывы владельцев.",
      category: "Вентиляция",
      author: "Дмитрий Волков",
      date: "10 января 2025",
      readTime: "10 мин",
      image: "heat recovery ventilation system diagram",
    },
    {
      id: 3,
      title: "7 признаков того, что кондиционеру нужна чистка",
      excerpt:
        "Узнайте, когда именно нужно проводить профилактическое обслуживание кондиционера. Рассказываем о последствиях несвоевременной чистки и способах ее предотвращения.",
      category: "Обслуживание",
      author: "Сергей Кузнецов",
      date: "5 января 2025",
      readTime: "5 мин",
      image: "air conditioner maintenance cleaning process",
    },
    {
      id: 4,
      title: "VRF системы для офисов: когда это оправдано",
      excerpt:
        "Анализируем, в каких случаях установка VRF системы экономически выгоднее обычных сплит-систем. Сравнение затрат на 5 лет эксплуатации.",
      category: "Коммерческие решения",
      author: "Алексей Морозов",
      date: "28 декабря 2024",
      readTime: "12 мин",
      image: "office vrf system installation commercial building",
    },
    {
      id: 5,
      title: "Инверторные vs обычные кондиционеры: что лучше в 2025",
      excerpt:
        "Детальное сравнение технологий, энергопотребления и реальной экономии. Помогаем сделать правильный выбор на основе ваших потребностей.",
      category: "Кондиционирование",
      author: "Дмитрий Волков",
      date: "20 декабря 2024",
      readTime: "7 мин",
      image: "inverter air conditioner technology comparison",
    },
    {
      id: 6,
      title: "Ошибки при монтаже вентиляции: топ-5 от профессионалов",
      excerpt:
        "Какие ошибки чаще всего допускают при установке вентиляционных систем и как их избежать. Реальные кейсы из нашей практики.",
      category: "Вентиляция",
      author: "Сергей Кузнецов",
      date: "15 декабря 2024",
      readTime: "9 мин",
      image: "ventilation installation mistakes professional tips",
    },
  ]

  const categories = ["Все статьи", "Кондиционирование", "Вентиляция", "Обслуживание", "Коммерческие решения"]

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
            <Link href="/blog" className="text-sm text-primary font-medium">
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
              Блог и статьи
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Полезные материалы о климатических системах
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Экспертные советы, гайды по выбору оборудования и актуальные новости индустрии от наших специалистов
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Поиск по статьям..."
                className="w-full pl-10 pr-4 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category, i) => (
                <Button key={i} variant={i === 0 ? "default" : "outline"} size="sm">
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <h3 className="text-2xl font-bold">Рекомендуем прочитать</h3>
          </div>
          <Card className="overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img
                  src={`/blog-featured.jpg?height=500&width=600&query=${articles[0].image}`}
                  alt={articles[0].title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  {articles[0].category}
                </Badge>
              </div>
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <h4 className="text-2xl font-bold mb-4 text-balance">{articles[0].title}</h4>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{articles[0].excerpt}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {articles[0].author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {articles[0].date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {articles[0].readTime}
                    </div>
                  </div>
                </div>
                <Button>
                  Читать статью <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article) => (
              <Card key={article.id} className="overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative overflow-hidden">
                  <img
                    src={`/blog-${article.id}.jpg?height=300&width=400&query=${article.image}`}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 right-4 bg-background/90 text-foreground backdrop-blur">
                    {article.category}
                  </Badge>
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold mb-3 text-balance line-clamp-2">{article.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">{article.excerpt}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {article.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    Читать далее <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" variant="outline">
              Загрузить еще статьи
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4">Подпишитесь на рассылку</h3>
            <p className="text-lg mb-8 opacity-90 leading-relaxed">
              Получайте полезные статьи о климатических системах и специальные предложения прямо на почту
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Ваш email"
                className="flex-1 px-4 py-3 rounded-md text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button type="submit" variant="secondary" size="lg" className="text-primary">
                Подписаться
              </Button>
            </form>
            <p className="text-sm mt-4 opacity-75">Никакого спама, только полезные материалы</p>
          </div>
        </div>
      </section>

      {/* Categories Overview */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Темы блога</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Выберите интересующую категорию для быстрого поиска статей
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl font-bold text-primary mb-2">12</div>
              <h4 className="font-semibold mb-1">Кондиционирование</h4>
              <p className="text-sm text-muted-foreground">Выбор и установка систем</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl font-bold text-primary mb-2">8</div>
              <h4 className="font-semibold mb-1">Вентиляция</h4>
              <p className="text-sm text-muted-foreground">Проектирование и монтаж</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl font-bold text-primary mb-2">15</div>
              <h4 className="font-semibold mb-1">Обслуживание</h4>
              <p className="text-sm text-muted-foreground">Уход и ремонт</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl font-bold text-primary mb-2">6</div>
              <h4 className="font-semibold mb-1">Коммерческие решения</h4>
              <p className="text-sm text-muted-foreground">Для бизнеса</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center max-w-3xl mx-auto bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Остались вопросы?</h3>
            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              Свяжитесь с нашими специалистами для бесплатной консультации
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
