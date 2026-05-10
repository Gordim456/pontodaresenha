import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET() {
  try {
    const result = await query('SELECT key, value FROM config')
    const config: Record<string, string> = {}
    result.rows.forEach((row: { key: string; value: string }) => {
      config[row.key] = row.value
    })
    return NextResponse.json(config)
  } catch (error) {
    console.error('[v0] Error fetching config:', error)
    return NextResponse.json({ error: 'Failed to fetch config' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { key, value } = body
    
    await query(
      `INSERT INTO config (key, value, updated_at) 
       VALUES ($1, $2, CURRENT_TIMESTAMP) 
       ON CONFLICT (key) DO UPDATE SET value = $2, updated_at = CURRENT_TIMESTAMP`,
      [key, value]
    )
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[v0] Error updating config:', error)
    return NextResponse.json({ error: 'Failed to update config' }, { status: 500 })
  }
}
