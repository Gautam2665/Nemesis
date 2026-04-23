export async function sendCombatPassEmail(
  toEmail: string,
  playerName: string,
  slotNumber: number
) {
  const htmlContent = `
    <div style="background-color: #0d0d0d; color: #ffffff; font-family: 'Courier New', Courier, monospace; padding: 40px 20px; max-width: 600px; margin: 0 auto; border: 1px solid #FF6A00;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #FF6A00; margin: 0; font-size: 24px; letter-spacing: 2px;">NEMESIS ESPORTS</h1>
        <p style="color: #666; font-size: 12px; letter-spacing: 4px; margin-top: 5px;">DOMINANCE DEFINED</p>
      </div>

      <div style="border-top: 1px solid #333; border-bottom: 1px solid #333; padding: 20px 0; margin-bottom: 30px;">
        <p style="margin: 0 0 10px 0; color: #aaa; font-size: 14px;">PLAYER CONFIRMED:</p>
        <h2 style="margin: 0; font-size: 28px; color: #fff;">${playerName.toUpperCase()}</h2>
      </div>

      <div style="margin-bottom: 30px;">
        <p style="color: #aaa; font-size: 14px; margin-bottom: 5px;">ASSIGNED SLOT NUMBER:</p>
        <div style="background: linear-gradient(90deg, rgba(255,106,0,0.1), transparent); padding: 15px; border-left: 3px solid #FF6A00; font-size: 32px; font-weight: bold;">
          #${String(slotNumber).padStart(4, '0')}
        </div>
      </div>

      <p style="line-height: 1.6; color: #ddd; font-size: 14px;">
        Your registration for the <strong>Mumbai National Series (NMN) Season 1</strong> is confirmed.
        We drop the complete schedule and tournament bracket exactly 24 hours before preliminary rounds begin.
      </p>

      <div style="margin-top: 40px; text-align: center;">
        <a href="https://discord.gg/7y8mmQ5p" style="background-color: #FF6A00; color: #000; text-decoration: none; padding: 12px 24px; font-weight: bold; border-radius: 2px; display: inline-block;">
          JOIN SECURE COMM CHANNEL (DISCORD)
        </a>
      </div>
    </div>
  `

  const payload = {
    sender: { name: 'NEMESIS ESPORTS', email: 'nemesis.esports24@gmail.com' },
    to: [{ email: toEmail, name: playerName }],
    subject: 'YOUR DIGITAL COMBAT PASS — NMN Season 1',
    htmlContent
  }

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'accept': 'application/json',
      'api-key': process.env.BREVO_API_KEY || '',
      'content-type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    const errData = await response.json().catch(() => null)
    throw new Error(`Brevo API Error: ${response.status} - ${JSON.stringify(errData)}`)
  }

  return response.json()
}
