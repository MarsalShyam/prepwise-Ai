// app/api/generate/route.ts
import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const openai = new OpenAI({
  apiKey: process.env.LLM_API_KEY || '',
  baseURL: process.env.LLM_BASE_URL || undefined,
});

export async function POST(req: Request) {
  try {
    const { subject, topics, examDate } = await req.json();

    if (!subject || !topics || !examDate) {
      return NextResponse.json({ error: 'Missing required parameters.' }, { status: 400 });
    }

    // Calculate dynamic time remaining days
    const today = new Date();
    const exam = new Date(examDate);
    const diffTime = Math.abs(exam.getTime() - today.getTime());
    const daysRemaining = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    const systemPrompt = `You are an expert AI academic tutor. Generate a daily structured study plan array based strictly on JSON format rules.
    Respond ONLY with a valid JSON array matching this exact schema layout structure:
    [
      {
        "day": "Day 1",
        "focus": "Topic Overview",
        "tasks": ["Read introduction chapter", "Review baseline lecture materials"]
      }
    ]`;

    const userPrompt = `Create a strict day-by-day study schedule spanning exactly ${daysRemaining} days leading up to my exam on ${examDate}. 
    Subject: ${subject}
    Topics to address: ${topics}`;

    const completion = await openai.chat.completions.create({
      model: process.env.LLM_MODEL || 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: "json_object" }, 
    });

    const responseText = completion.choices[0].message.content || '[]';
    let parsedPlan;
    
    try {
      const parsedData = JSON.parse(responseText);
      parsedPlan = Array.isArray(parsedData) ? parsedData : (parsedData.schedule || parsedData.plan || []);
    } catch {
      return NextResponse.json({ error: 'Failed to process AI schema output.' }, { status: 500 });
    }

    // Save the newly produced plan directly to Supabase
    const { data, error } = await supabase
      .from('study_plans')
      .insert([{ subject, topics, exam_date: examDate, plan_content: parsedPlan }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Generation Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}