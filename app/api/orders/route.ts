import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET() {
  try {
    const result = await query('SELECT * FROM orders ORDER BY created_at DESC')
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('[v0] Error fetching orders:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { 
      customer_name, 
      customer_phone, 
      customer_address, 
      items, 
      total, 
      order_type, 
      payment_method,
      notes 
    } = body
    
    const result = await query(
      `INSERT INTO orders (customer_name, customer_phone, customer_address, items, total, order_type, payment_method, notes, status) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'pending') RETURNING *`,
      [customer_name, customer_phone, customer_address, JSON.stringify(items), total, order_type, payment_method, notes]
    )
    
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('[v0] Error creating order:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { id, status } = body
    
    const result = await query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    )
    
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('[v0] Error updating order:', error)
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 })
  }
}
