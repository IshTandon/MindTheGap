import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { title, body, url, adminSecret } = await req.json()

    if (adminSecret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const webpush = (await import('web-push')).default

    webpush.setVapidDetails(
      `mailto:${process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? 'admin@mindthegap.app'}`,
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? '',
      process.env.VAPID_PRIVATE_KEY ?? ''
    )

    const payload = JSON.stringify({
      title: title ?? 'Mind the Gap',
      body: body ?? 'New content is available!',
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-72x72.png',
      url: url ?? '/',
      timestamp: Date.now(),
    })

    // In production: fetch all subscriptions from Supabase and send in batches
    // const { data: subs } = await supabase.from('push_subscriptions').select('*')
    // const results = await Promise.allSettled(
    //   subs.map(sub => webpush.sendNotification(
    //     { endpoint: sub.endpoint, keys: sub.keys }, payload
    //   ))
    // )

    console.log('Would send push notification:', payload)
    return NextResponse.json({ ok: true, sent: 0, message: 'Connect Supabase to send to real subscribers' })
  } catch (err) {
    console.error('Push send error:', err)
    return NextResponse.json({ error: 'Failed to send notifications' }, { status: 500 })
  }
}
