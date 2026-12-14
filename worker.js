// language: JavaScript, file: worker.js
// Cloudflare Worker: принимает boc, шлёт увед в Telegram.
const BOT_TOKEN = 'ТОКЕН_ОТ_BOTFATHER';
const CHAT_ID   = 'ТВОЙ_CHAT_ID';

export default {
  async fetch(req, env, ctx) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('only POST', { status: 405 });

    const body = await req.json();
    const text = `🎁 Тестовая подпись\nboc: ${String(body.boc).slice(0, 60)}…\nua: ${body.ua}`;

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text })
    });

    return new Response(JSON.stringify({ ok: true }), { headers: cors });
  }
};