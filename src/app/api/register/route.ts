import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { supabaseAdmin } from '@/lib/supabase'
import { sendCombatPassEmail } from '@/lib/brevo'

const schema = z.object({
  playerName:   z.string().min(2).max(50),
  email:        z.string().email(),
  phone:        z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  gameUid:      z.string().min(3).max(30),
  teamName:     z.string().max(40).optional(),
  tournamentId: z.string().min(1),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
    }

    const data = parsed.data
    const ip = req.headers.get('x-forwarded-for') ?? 'unknown'

    // 1. Check if Supabase keys exist (prevent server crash if not yet configured)
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ error: 'Database not connected. Add Supabase keys to .env.local.' }, { status: 500 })
    }

    // 2. Insert into Supabase registrations table
    const { data: insertedData, error: dbError } = await supabaseAdmin
      .from('registrations')
      .insert({
        tournament_id: data.tournamentId,
        player_name: data.playerName,
        email: data.email,
        phone: data.phone,
        game_uid: data.gameUid,
        team_name: data.teamName || null,
        registration_ip: ip
      })
      .select('slot_number')
      .single()

    if (dbError) {
      console.error('[DATABASE ERROR]', dbError)
      // Check for unique constraint violation
      if (dbError.code === '23505') {
        const field = dbError.message.includes('email') ? 'Email' : 'BGMI UID'
        return NextResponse.json({ error: `This ${field} has already been registered.` }, { status: 409 })
      }
      return NextResponse.json({ error: 'Failed to secure slot in database.' }, { status: 500 })
    }

    const slotNumber = insertedData.slot_number

    // 3. Send Brevo "Digital Combat Pass" email
    if (process.env.BREVO_API_KEY) {
      try {
        await sendCombatPassEmail(data.email, data.playerName, slotNumber)
        console.log(`[EMAIL SENT] Slot #${slotNumber} -> ${data.email}`)
      } catch (err) {
        // We don't fail the registration if the email fails, just log it
        console.error('[EMAIL ERROR]', err)
      }
    } else {
      console.warn('[WARNING] Brevo API Key missing. Skipping email dispatch.')
    }

    return NextResponse.json({
      success: true,
      slotNumber: slotNumber,
      message: 'Registration confirmed! Check your email for your Digital Combat Pass.',
    }, { status: 201 })

  } catch (error) {
    console.error('[SERVER ERROR]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

