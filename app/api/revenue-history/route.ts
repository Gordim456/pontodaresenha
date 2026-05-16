import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

// Buscar historico de receita acumulada
export async function GET() {
  try {
    const result = await query(
      `SELECT 
        COALESCE(SUM(total_revenue), 0) as total_revenue,
        COALESCE(SUM(total_orders), 0) as total_orders,
        COALESCE(SUM(total_delivery), 0) as total_delivery,
        COALESCE(SUM(total_dinein), 0) as total_dinein
      FROM revenue_history`
    )
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('[v0] Error fetching revenue history:', error)
    return NextResponse.json({ 
      total_revenue: 0, 
      total_orders: 0, 
      total_delivery: 0, 
      total_dinein: 0 
    })
  }
}

// Salvar snapshot de receita antes de excluir pedidos
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { total_revenue, total_orders, total_delivery, total_dinein } = body
    
    const today = new Date().toISOString().split('T')[0]
    
    const result = await query(
      `INSERT INTO revenue_history (date, total_revenue, total_orders, total_delivery, total_dinein)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [today, total_revenue, total_orders, total_delivery, total_dinein]
    )
    
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('[v0] Error saving revenue history:', error)
    return NextResponse.json({ error: 'Failed to save revenue history' }, { status: 500 })
  }
}
