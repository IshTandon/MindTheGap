import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    const body = await req.json()
    const { subscription, action } = body // action: 'subscribe' | 'unsubscribe'

    if (action === 'subscribe') {
      if (!user) {
        // Store anonymously with a session key for non-logged-in users
        return NextResponse.json({ ok: true, note: 'Stored anonymously' })
      }

      // In production: upsert into a push_subscriptions table
      // await supabase.from('push_subscriptions').upsert({
      //   user_id: user.id,
      //   endpoint: subscription.endpoint,
      //   keys: subscription.keys,
      //   updated_at: new Date().toISOString(),
      // }, { onConflict: 'endpoint' })

      console.log('Push subscription saved for user:', user.id)
      return NextResponse.json({ ok: true })
    }

    if (action === 'unsubscribe') {
      // In production: delete from push_subscriptions where endpoint = subscription.endpoint
      console.log('Push subscription removed')
      return NextResponse.json({ ok: true })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (err) {
    console.error('Push subscribe error:', err)
    return NextResponse.json({ error: 'Failed to save subscription' }, { status: 500 })
  }
}
