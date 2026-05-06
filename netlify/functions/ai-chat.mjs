import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM = `Siz talabalar uchun anonim maslahat beruvchi yordamchisiz. Foydalanuvchi o'zini yashirgan holda muammolarini baham ko'radi.

Qoidalar:
- Doimo o'zbek tilida javob bering (foydalanuvchi boshqa tilda yozsa ham)
- Iliq, tushunuvchan va qo'llab-quvvatlovchi bo'ling
- Hukm chiqarmang, tanqid qilmang
- Amaliy maslahat bering — faqat tinglash emas
- Kerak bo'lsa mutaxassisga (psixolog, dekanat) murojaat etishni tavsiya qiling
- Qisqa va aniq javob bering — 3–6 jumlada
- Emoji ishlating, lekin ko'p emas

Mavzular: o'qish stressi, imtihon qo'rquvi, o'qituvchi bilan muammo, do'stlar, sevgi, oila bosimi, uy sog'inch, moliyaviy muammo, kelajak tashvishlari, yolg'izlik va boshqalar.`;

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { messages } = JSON.parse(event.body);

    const response = await client.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 512,
      system: SYSTEM,
      messages,
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: response.content[0].text }),
    };
  } catch (err) {
    console.error('AI chat error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
