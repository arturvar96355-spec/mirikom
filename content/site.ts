export const site = {
  name: "Nordwerk",
  nameRu: "Нордверк",
  tagline: "BMW service · since 2009",
  since: 2009,
  address: "Москва, ул. Образцовая, 12с3",
  district: "Западный округ",
  phone: "+7 (900) 555-01-23",
  phoneHref: "tel:+79005550123",
  telegramHref: "https://t.me/nordwerk_demo",
  telegramHandle: "nordwerk_demo",
  whatsappNumber: "",
  whatsappPlaceholder: "[номер WhatsApp]",
  hours: "Ежедневно 10:00–20:00",
  hoursNote: "",
  warranty: "12 месяцев",
  legalEntity: "ООО «Нордверк» (вымышленное)",
  logoNote: "логотип-пример",
  rating: { value: 4.8, count: 214, reviews: 67, badge: "Выбор клиентов" },
  diagnosticsPrice: 6000,
  alsoServe: ["MINI", "Mercedes-Benz", "Maybach", "Porsche", "Audi", "Lamborghini", "Lexus", "Genesis"],
  disclaimer:
    "BMW — зарегистрированный товарный знак BMW AG. Nordwerk — вымышленный независимый сервис, не является официальным дилером.",
  conceptMark:
    "Демо-проект для портфолио. Все названия, адреса, телефоны, имена и отзывы вымышлены; совпадения случайны.",
} as const;

export const nav = [
  { label: "Услуги", href: "/#services" },
  { label: "Серии", href: "/#series" },
  { label: "Как работаем", href: "/#process" },
  { label: "Отзывы", href: "/#reviews" },
  { label: "Как найти", href: "/#route" },
] as const;
