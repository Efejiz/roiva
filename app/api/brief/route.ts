import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2),
  company: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  website: z.string().optional(),
  services: z.array(z.string()),
  budget: z.string(),
  timeline: z.string(),
  description: z.string().min(50),
  referral: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = schema.parse(body)

    // Store in Firestore via Firebase Admin (server side)
    // In production: import firebase-admin and write to Firestore
    // Also: trigger AI scoring via OpenAI, send Slack notification, send email

    // For now, log and return success
    console.log('Brief received:', data)

    // TODO: integrate Firebase Admin SDK
    // const { db: adminDb } = await import('@/lib/firebase/admin')
    // await adminDb.collection('brief_submissions').add({ ...data, status: 'new', createdAt: FieldValue.serverTimestamp() })

    // TODO: AI scoring
    // TODO: Slack webhook notification
    // TODO: Email confirmation via Resend

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
