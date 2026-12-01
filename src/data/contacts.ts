import { contactInfo } from "@/data/contact-info";

export const contactsData = {
  meta: {
    title: "Контакты",
    description:
      "Контакты предприятия ГУРТ. г. Могилев, пер. Гаражный, 15/1. Телефон, email, Telegram, Viber. Схема проезда.",
  },
  hero: {
    eyebrow: "Связь с нами",
    title: "Контакты",
    subtitle:
      "Работаем с 8:00 до 17:00 по будням. Ответим на вопрос или рассчитаем стоимость детали в течение 1 рабочего дня.",
  },

  company: {
    name: 'ООО "ГУРТ"',
    unp: "490291234",
    address: "Республика Беларусь, г. Могилев, пер. Гаражный, 15/1",
    addressShort: "г. Могилев, пер. Гаражный, 15/1",
    workingHours: "Пн–Пт: 08:00–17:00, Сб–Вс: выходные",
    bankDetails: {
      bank: 'ОАО "БПС-Сбербанк"',
      account: "BY12BPSB30121234567890000000",
      bic: "BPSBBY2X",
    },
  },

  contacts: [
    {
      type: "phone",
      ...contactInfo.phone,
    },
    {
      type: "phone2",
      ...contactInfo.officePhone,
    },
    {
      type: "email",
      ...contactInfo.email,
    },
    {
      type: "telegram",
      ...contactInfo.telegram,
    },
    {
      type: "viber",
      ...contactInfo.viber,
    },
  ],

  map: {
    lat: 53.9045,
    lng: 30.3408,
    zoom: 15,
    address: "г. Могилев, пер. Гаражный, 15/1",
  },

  directions: [
    "От ж/д вокзала: общественным транспортом до района пер. Гаражный, затем 5 минут пешком",
    "Автомобилем: со стороны Минска по Брестскому шоссе, далее по навигатору до пер. Гаражный, 15/1",
    "Есть парковка для автомобилей и грузовых фургонов",
  ],

  form: {
    title: "Отправить запрос",
    subtitle: "Прикрепите чертёж или опишите задачу. Ответим с расчётом стоимости.",
    fields: [
      { name: "name", label: "Ваше имя", type: "text", required: true },
      { name: "company", label: "Компания", type: "text", required: false },
      { name: "phone", label: "Телефон", type: "tel", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "message", label: "Описание задачи / чертёж", type: "textarea", required: true },
    ],
    submitButton: "Отправить запрос",
    note: "Принимаем файлы DWG, DXF, STEP, PDF, JPG до 10 МБ",
  },
} as const;
