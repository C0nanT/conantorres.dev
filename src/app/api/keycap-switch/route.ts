import { tryChange } from '@/lib/keycap/change-throttle'
import { getSwitch, setSwitch } from '@/lib/keycap/switch-store'
import { isSwitchId } from '@/lib/keycap/switches'
import { getClientIp } from '@/lib/reader/rate-limit'

// The keycap switch colour shared by every visitor. Public: anyone may read
// it and change it (one of the fixed ids, throttled per IP).
export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'no-store' }

export function GET() {
  return Response.json({ switch: getSwitch() }, { headers: NO_STORE })
}

export async function PUT(request: Request) {
  const body: unknown = await request.json().catch(() => null)
  const value =
    body && typeof body === 'object' && 'switch' in body
      ? body.switch
      : undefined
  if (!isSwitchId(value)) {
    return Response.json(
      { error: 'invalid-switch' },
      { status: 400, headers: NO_STORE }
    )
  }
  if (!tryChange(await getClientIp())) {
    return Response.json(
      { error: 'too-many-changes' },
      { status: 429, headers: NO_STORE }
    )
  }
  if (!setSwitch(value)) {
    return Response.json(
      { error: 'save-failed' },
      { status: 500, headers: NO_STORE }
    )
  }
  return Response.json({ switch: value }, { headers: NO_STORE })
}
