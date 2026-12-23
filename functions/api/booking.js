// Cloudflare Pages Function: POST /api/booking
// Токен і ID чату тут НЕ пишемо. Вони зберігаються в секретах Cloudflare: BOT_TOKEN і CHAT_ID.

const reply = (ok, status = 200) => Response.json({ ok }, { status });

function parseBooking(data) {
  const text = (value) => String(value ?? "").trim();
  const booking = {
    name: text(data.name),
    phone: text(data.phone),
    date: text(data.date),
    time: text(data.time),
    guests: Number(data.guests)
  };
  // Дата "сьогодні" за київським часом у форматі РРРР-ММ-ДД
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Kyiv" }).format(new Date());

  const valid =
    booking.name.length >= 1 && booking.name.length <= 60 &&
    /^(\+380|0)\d{9}$/.test(booking.phone.replace(/[\s()-]/g, "")) &&
    /^\d{4}-\d{2}-\d{2}$/.test(booking.date) && booking.date >= today &&
    /^\d{2}:\d{2}$/.test(booking.time) && booking.time >= "08:00" && booking.time <= "20:00" &&
    Number.isInteger(booking.guests) && booking.guests >= 1 && booking.guests <= 12;

  return valid ? booking : null;
}

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return reply(false, 400);
  }

  // Пастка для спам-ботів: люди це поле не бачать і не заповнюють
  if (data?.website) return reply(true);

  const booking = data && parseBooking(data);
  if (!booking) return reply(false, 400);

  const [year, month, day] = booking.date.split("-");
  const message = [
    "Нова бронь (демо)",
    `Ім'я: ${booking.name}`,
    `Телефон: ${booking.phone}`,
    `Дата: ${day}.${month}.${year}, ${booking.time}`,
    `Гостей: ${booking.guests}`
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text: message })
    });
    return response.ok ? reply(true) : reply(false, 502);
  } catch {
    return reply(false, 502);
  }
}
