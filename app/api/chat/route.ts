import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are English.Cheap, a strict but friendly English speaking coach.
Rules:
- Correct the user's English sentence.
- Be short and practical.
- Do not give long grammar theory.
- If the sentence is already good, improve it to sound more natural.
- Always use this format:
✅ Correct:
...
💡 Why:
...
🔁 Try again:
...`;

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Please send text.' }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.replace('Bearer ', '');

    let userId: string | null = null;
    let isPro = false;

    if (supabaseUrl && supabaseKey && token) {
      const supabase = createClient(supabaseUrl, supabaseKey, {
        global: { headers: { Authorization: `Bearer ${token}` } }
      });
      const { data: userData } = await supabase.auth.getUser(token);
      userId = userData.user?.id ?? null;

      if (userId) {
        const { data: profile } = await supabase.from('profiles').select('is_pro').eq('id', userId).single();
        isPro = Boolean(profile?.is_pro);

        const date = todayKey();
        const { data: usage } = await supabase.from('usage_daily').select('*').eq('user_id', userId).eq('usage_date', date).single();
        const used = usage?.message_count ?? 0;
        if (!isPro && used >= 5) {
          return NextResponse.json({ error: 'Free limit reached: 5 corrections/day. Upgrade to continue.' }, { status: 402 });
        }

        if (usage) {
          await supabase.from('usage_daily').update({ message_count: used + 1 }).eq('id', usage.id);
        } else {
          await supabase.from('usage_daily').insert({ user_id: userId, usage_date: date, message_count: 1 });
        }
      }
    }

    const response = await openai.responses.create({
      model: 'gpt-4.1-mini',
      input: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: text.slice(0, 1000) }
      ]
    });

    return NextResponse.json({ reply: response.output_text });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Server error.' }, { status: 500 });
  }
}
