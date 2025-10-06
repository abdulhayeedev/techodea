import { NextResponse } from "next/server"

/* simple contact endpoint that accepts JSON and responds 200. 
   In production, forward to email or CRM. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body || !body.email || !body.message) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  // Debug log; replace with integration (email/CRM) as needed.
  console.log("[Techodea] Contact request:", body)

  return NextResponse.json({ ok: true })
}
