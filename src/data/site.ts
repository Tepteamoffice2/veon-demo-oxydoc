// All facts on the page come from veon/client.json (ids in comments). Nothing here is invented.

export const FUTURE = "Розділ у розробці";

// company.contacts.phones
export const phones = [
  { label: "067 806 55 88", href: "tel:+380678065588" },
  { label: "050 605 55 88", href: "tel:+380506055588" },
] as const;

// company.contacts.emails
export const email = "info@oxydoc.ua";

const b2bBody = [
  "Назва закладу:",
  "ЄДРПОУ:",
  "Що потрібно:",
  "Кількість:",
  "Контактна особа і телефон:",
].join("\n");

export const mail = {
  plain: `mailto:${email}`,
  b2b: `mailto:${email}?subject=${encodeURIComponent("Запит рахунку / комерційної пропозиції")}&body=${encodeURIComponent(b2bBody)}`,
} as const;

// company.contacts.hours (verbatim wording, U-R008 is a client decision)
export const hours = [
  "ПН–ПТ: з 9:00 до 18:00",
  "Черговий режим: ПТ–ПН та вихідні дні: з 9:00 до 20:00",
];

// company.contacts.addresses, company.geography[1]
export const address = "49100, Дніпро, Єреванська, 46";

// socials[] status: confirmed
export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/oxydoc.ua/" },
  { label: "Instagram", href: "https://www.instagram.com/oxydoc.ukraine/" },
] as const;

export const nav = [
  { label: "Для дому", href: "#dlia-domu" },
  { label: "Оренда", href: "#orenda" },
  { label: "Закладам", href: "#zakladam" },
  { label: "Доставка й оплата", href: "#umovy" },
  { label: "Контакти", href: "#kontakty" },
] as const;

// company.business_lines (8 directions); core = first four
export const directions = [
  { title: "Кисневе обладнання", items: "кисневі концентратори, балони та балончики, комплектуючі, пульсоксиметри", core: true },
  { title: "CPAP і BiPAP", items: "апарати, маски, комплектуючі, уцінка", core: true },
  { title: "Штучна вентиляція легень", items: "ШВЛ, НІВЛ, HFOT, відкашлювачі", core: true },
  { title: "Кисневі станції", items: "киснева й азотна станції, газифікатори", core: true },
  { title: "Обладнання для медичних установ", items: "стерилізація, хірургія, фізіотерапія, офтальмологія, неонатологія, кардіологія, меблі, стоматологія тощо", core: false },
  { title: "Устаткування для кисневих коктейлів", items: "апарати, міксери, стійки для кисневого бару", core: false },
  { title: "Тактична медицина", items: "аптечки, джгути, бинти", core: false },
  { title: "Альтернативна енергетика", items: "генератори, інвертори, портативні зарядні станції, обігрівачі", core: false },
] as const;

// company.products_services[0]
export const brands = [
  "Drive DeVilbiss", "ResMed", "Philips Respironics", "Löwenstein Medical", "Weinmann", "Hamilton",
  "EcoFlow", "Yonker", "Olive", "Konsung", "MEDIKA", "Oxytech", "Kare Medical", "БІОМЕД", "Comen",
];
