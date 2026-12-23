// Український текст лежить в HTML, тут тільки переклади
const translations = {
  en: {
    alt_hero: "Cup of latte with latte art on a wooden table", alt_about: "Bar counter with wooden shelves and plants", alt_room: "Coffee house room with wooden tables and plants", alt_cup: "Coffee with latte art on a saucer", alt_sweet: "Croissants on a tray", alt_beans: "Roasting coffee beans",
    credits: "Photos:",
    title: "Zerno — a cozy coffee house",
    skip: "Skip to content", menuBtn: "Open menu",
    navMenu: "Menu", navPromo: "Offers", navAbout: "About", navGallery: "Gallery", navReviews: "Reviews", navContacts: "Contacts",
    heroKicker: "A coffee house in your town", heroTitle: "Warm coffee for a slow morning",
    heroText: "We roast in small batches, bake desserts daily and always have a seat by the window for you.",
    heroMenu: "See the menu", heroBook: "Book a table",
    menuTitle: "Menu", tabCoffee: "Coffee", tabTea: "Tea & more", tabSweet: "Desserts",
    espresso: "Espresso", americano: "Americano", cappuccino: "Cappuccino", latte: "Latte", flat: "Flat white", raf: "Vanilla raf",
    blackTea: "Black tea with thyme", greenTea: "Jasmine green tea", seaTea: "Sea buckthorn tea", cocoa: "Cocoa with marshmallows", lemonade: "Homemade lemonade",
    croissant: "Butter croissant", cheesecake: "Cheesecake", honey: "Honey cake", bun: "Cinnamon bun", cookie: "Oat cookie",
    promoTitle: "Offers",
    p1Tag: "Daily until 11:00", p1Title: "Morning combo", p1Text: "Cappuccino and croissant for 115 ₴ instead of 135 ₴.",
    p2Tag: "Always", p2Title: "Sixth coffee is free", p2Text: "Collect stamps on your guest card.",
    p3Tag: "After 19:00", p3Title: "Desserts −30%", p3Text: "On all of the day's baking while it lasts.",
    aboutTitle: "About us",
    aboutText1: "Zerno is a small coffee house where there is no need to hurry. We pick our coffee ourselves and brew it the way we like to drink it.",
    aboutText2: "Come to work, meet friends or simply wait out the rain with a cup of cocoa.",
    galleryTitle: "Gallery", g1: "Cozy room", g2: "Coffee", g3: "Fresh desserts", g4: "Our own roast",
    reviewsTitle: "Reviews", reviewsNote: "Sample reviews for demonstration.",
    r1: "“The best cappuccino around, and always a friendly welcome.”", r1Name: "Olena",
    r2: "“I love working here: quiet, with sockets and good tea.”", r2Name: "Andrii",
    r3: "“Honey cake just like at home. We take some every weekend.”", r3Name: "Mariia",
    bookTitle: "Book a table", bookText: "Leave a request and we will call you to confirm.",
    fName: "Name", fPhone: "Phone", fDate: "Date", fTime: "Time", timeHint: "08:00 to 20:00", fGuests: "Number of guests", fSend: "Send request",
    fOk: "Thank you! Your request has been sent.",
    fSending: "Sending…", fError: "Could not send the request. Please try again later.",
    fDemo: "This is a demo: the request goes to the site's author. Please don't enter a real number.",
    contactsTitle: "Contacts", cAddress: "Address", cAddressText: "1 Prykladna St.",
    cHours: "Opening hours", cHoursText: "Daily, 08:00–21:00", cPhone: "Phone",
    footer: "Zerno is a demo website. The name, prices and contacts are fictional."
  },
  ru: {
    alt_hero: "Чашка латте с рисунком на деревянном столе", alt_about: "Барная стойка с деревянными полками и растениями", alt_room: "Зал кофейни с деревянными столами и растениями", alt_cup: "Кофе с латте-артом на блюдце", alt_sweet: "Круассаны на подносе", alt_beans: "Обжарка кофейных зёрен",
    credits: "Фото:",
    title: "Зерно — уютная кофейня",
    skip: "К содержимому", menuBtn: "Открыть меню",
    navMenu: "Меню", navPromo: "Акции", navAbout: "О нас", navGallery: "Галерея", navReviews: "Отзывы", navContacts: "Контакты",
    heroKicker: "Кофейня в вашем городе", heroTitle: "Тёплый кофе для неспешного утра",
    heroText: "Обжариваем зерно небольшими партиями, печём десерты каждый день и всегда найдём вам место у окна.",
    heroMenu: "Посмотреть меню", heroBook: "Забронировать столик",
    menuTitle: "Меню", tabCoffee: "Кофе", tabTea: "Чай и другое", tabSweet: "Десерты",
    espresso: "Эспрессо", americano: "Американо", cappuccino: "Капучино", latte: "Латте", flat: "Флэт уайт", raf: "Раф ванильный",
    blackTea: "Чёрный чай с чабрецом", greenTea: "Зелёный чай с жасмином", seaTea: "Облепиховый чай", cocoa: "Какао с маршмеллоу", lemonade: "Домашний лимонад",
    croissant: "Круассан с маслом", cheesecake: "Чизкейк", honey: "Медовик", bun: "Булочка с корицей", cookie: "Овсяное печенье",
    promoTitle: "Акции",
    p1Tag: "Ежедневно до 11:00", p1Title: "Утреннее комбо", p1Text: "Капучино и круассан за 115 ₴ вместо 135 ₴.",
    p2Tag: "Постоянно", p2Title: "Шестой кофе в подарок", p2Text: "Собирайте отметки на карте гостя.",
    p3Tag: "После 19:00", p3Title: "Десерты −30%", p3Text: "На всю дневную выпечку, пока она есть.",
    aboutTitle: "О нас",
    aboutText1: "«Зерно» — небольшая кофейня, где никуда не нужно спешить. Мы сами выбираем кофе и варим его так, как любим пить сами.",
    aboutText2: "Здесь можно поработать, встретиться с друзьями или просто переждать дождь с чашкой какао.",
    galleryTitle: "Галерея", g1: "Уютный зал", g2: "Кофе", g3: "Свежие десерты", g4: "Зерно собственной обжарки",
    reviewsTitle: "Отзывы", reviewsNote: "Примеры отзывов для демонстрации.",
    r1: "«Самый вкусный капучино в районе, и всегда приветливо».", r1Name: "Елена",
    r2: "«Люблю здесь работать: тихо, есть розетки и вкусный чай».", r2Name: "Андрей",
    r3: "«Медовик как дома. Берём с собой каждые выходные».", r3Name: "Мария",
    bookTitle: "Забронировать столик", bookText: "Оставьте заявку, и мы позвоним, чтобы подтвердить бронь.",
    fName: "Имя", fPhone: "Телефон", fDate: "Дата", fTime: "Время", timeHint: "с 08:00 до 20:00", fGuests: "Количество гостей", fSend: "Отправить заявку",
    fOk: "Спасибо! Заявка отправлена.",
    fSending: "Отправляем…", fError: "Не удалось отправить заявку. Попробуйте позже.",
    fDemo: "Это демо: заявка придёт автору сайта. Не вводите настоящий номер.",
    contactsTitle: "Контакты", cAddress: "Адрес", cAddressText: "ул. Прикладная, 1",
    cHours: "Часы работы", cHoursText: "Ежедневно, 08:00–21:00", cPhone: "Телефон",
    footer: "«Зерно» — демонстрационный сайт. Название, цены и контакты вымышленные."
  }
};

const textNodes = document.querySelectorAll("[data-i18n]");
const labelNodes = document.querySelectorAll("[data-i18n-label]");
const langButtons = document.querySelectorAll("[data-lang]");
const langToggle = document.querySelector(".lang__toggle");
const langList = document.querySelector(".lang__list");
const altNodes = document.querySelectorAll("[data-i18n-alt]");

// Запам'ятовуємо український текст зі сторінки
translations.uk = { title: document.title };
textNodes.forEach((el) => { translations.uk[el.dataset.i18n] = el.textContent; });
labelNodes.forEach((el) => { translations.uk[el.dataset.i18nLabel] = el.getAttribute("aria-label"); });
altNodes.forEach((el) => { translations.uk[el.dataset.i18nAlt] = el.alt; });

// Тексти, яких спочатку немає на сторінці
translations.uk.fSending = "Надсилаємо…";
translations.uk.fError = "Не вдалося надіслати заявку. Спробуйте пізніше.";

function setLanguage(lang) {
  const dict = translations[lang] || translations.uk;
  textNodes.forEach((el) => { el.textContent = dict[el.dataset.i18n]; });
  labelNodes.forEach((el) => { el.setAttribute("aria-label", dict[el.dataset.i18nLabel]); });
  altNodes.forEach((el) => { el.alt = dict[el.dataset.i18nAlt]; });
  document.title = dict.title;
  document.documentElement.lang = lang;
  langButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  const active = [...langButtons].find((b) => b.dataset.lang === lang);
  langToggle.querySelector(".lang__current").innerHTML = active.innerHTML;
}

// localStorage може бути недоступним, тоді просто не запам'ятовуємо вибір
function readLanguage() {
  try { return localStorage.getItem("lang"); } catch { return null; }
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try { localStorage.setItem("lang", button.dataset.lang); } catch {}
  });
});

const saved = readLanguage();
setLanguage(translations[saved] ? saved : "uk");

// Випадаючий список мов
function toggleLangList(open) {
  langList.hidden = !open;
  langToggle.setAttribute("aria-expanded", String(open));
}

langToggle.addEventListener("click", () => toggleLangList(langList.hidden));
langButtons.forEach((button) => button.addEventListener("click", () => {
  toggleLangList(false);
  langToggle.focus();
}));
document.addEventListener("click", (e) => { if (!e.target.closest(".lang")) toggleLangList(false); });
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || langList.hidden) return;
  toggleLangList(false);
  langToggle.focus();
});

// Мобільне меню
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

function toggleNav(open) {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
}

burger.addEventListener("click", () => toggleNav(!nav.classList.contains("is-open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) toggleNav(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleNav(false); });

// Вкладки меню (мишею та стрілками)
const tabs = [...document.querySelectorAll('[role="tab"]')];

function selectTab(tab) {
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute("aria-selected", String(active));
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !active;
  });
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

// Підказки форми трьома мовами (замість стандартних від браузера)
const formErrors = {
  uk: {
    required: "Заповніть це поле.",
    phone: "Введіть номер у форматі +380XXXXXXXXX або 0XXXXXXXXX.",
    date: "Оберіть сьогоднішню або пізнішу дату.",
    time: "Бронюємо з 08:00 до 20:00.",
    guests: "Вкажіть від 1 до 12 гостей."
  },
  en: {
    required: "Please fill in this field.",
    phone: "Enter the number as +380XXXXXXXXX or 0XXXXXXXXX.",
    date: "Choose today or a later date.",
    time: "Bookings are from 08:00 to 20:00.",
    guests: "Enter from 1 to 12 guests."
  },
  ru: {
    required: "Заполните это поле.",
    phone: "Введите номер в формате +380XXXXXXXXX или 0XXXXXXXXX.",
    date: "Выберите сегодняшнюю или более позднюю дату.",
    time: "Бронируем с 08:00 до 20:00.",
    guests: "Укажите от 1 до 12 гостей."
  }
};

// Бронювання: заявка йде на /api/booking, а звідти в Telegram
const form = document.getElementById("booking-form");
const status = form.querySelector(".form__status");

const now = new Date();
form.elements.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const fields = [...form.querySelectorAll("input")];

function validateField(field) {
  field.setCustomValidity("");
  const { validity, name, value } = field;
  let error = "";
  if (name === "guests" && !validity.valid) error = "guests";
  else if (validity.valueMissing || validity.badInput) error = "required";
  else if (name === "phone" && !/^(\+380|0)\d{9}$/.test(value.replace(/[\s()-]/g, ""))) error = "phone";
  else if (name === "date" && validity.rangeUnderflow) error = "date";
  else if (name === "time" && !validity.valid) error = "time";
  if (error) field.setCustomValidity(formErrors[document.documentElement.lang][error]);
}

const validateForm = () => fields.forEach(validateField);
fields.forEach((field) => field.addEventListener("input", () => validateField(field)));
// Після зміни мови оновлюємо тексти підказок
langButtons.forEach((button) => button.addEventListener("click", validateForm));
validateForm();

const submitButton = form.querySelector('[type="submit"]');

function showStatus(key) {
  // data-i18n міняємо, щоб повідомлення перекладалося разом зі сторінкою
  status.dataset.i18n = key;
  status.textContent = translations[document.documentElement.lang][key];
  status.classList.toggle("is-error", key === "fError");
  status.hidden = false;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  submitButton.disabled = true;
  showStatus("fSending");

  try {
    const response = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error("not sent");
    form.reset();
    validateForm();
    showStatus("fOk");
  } catch {
    // Поля не очищаємо, щоб людина могла надіслати ще раз
    showStatus("fError");
  } finally {
    submitButton.disabled = false;
  }
});
form.addEventListener("input", () => { status.hidden = true; });
