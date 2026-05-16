import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET() {
  try {
    const result = await query('SELECT * FROM products ORDER BY category, name')
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('[v0] Error fetching products:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, description, price, image, category } = body
    
    const result = await query(
      'INSERT INTO products (name, description, price, image, category) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, description, price, image, category]
    )
    
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('[v0] Error creating product:', error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { id, name, description, price, image, category, available } = body
    
    const result = await query(
      'UPDATE products SET name=$1, description=$2, price=$3, image=$4, category=$5, available=$6 WHERE id=$7 RETURNING *',
      [name, description, price, image, category, available, id]
    )
    
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('[v0] Error updating product:', error)
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    await query('DELETE FROM products WHERE id = $1', [id])
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[v0] Error deleting product:', error)
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 })
  }
}
