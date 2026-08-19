import type { Config, Context } from '@netlify/functions'
import OpenAI from 'openai'

const openai = new OpenAI()

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  let message: unknown
  let tier: unknown
  try {
    ;({ message, tier } = await req.json())
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  if (!message || typeof message !== 'string') {
    return Response.json({ error: 'Please enter a message.' }, { status: 400 })
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4.1-mini',
      messages: [
        {
          role: 'system',
          content: `You are Panther AI (Tier: ${tier || 'Standard'}). Assist the user clearly, helpfully and accurately.`,
        },
        { role: 'user', content: message },
      ],
      temperature: 0.7,
    })

    const reply = completion.choices[0]?.message?.content
    if (!reply) {
      return Response.json({ error: 'The model returned no text response.' }, { status: 502 })
    }

    return Response.json({ reply })
  } catch (err) {
    console.error('AI Gateway error:', err)
    return Response.json({ error: 'Could not reach the AI service. Please try again.' }, { status: 500 })
  }
}

export const config: Config = {
  path: '/api/chat',
}
