import { Pool } from 'pg'

export const SCHEMA = 'ponto_resenha'

const pool = new Pool({
  host: process.env.DB_HOST || '168.231.93.220',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'gvsoftware',
  user: process.env.DB_USER || 'gvuser',
  password: process.env.DB_PASSWORD || '153045',
  ssl: false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})

export async function query(text: string, params?: unknown[]) {
  const client = await pool.connect()
  try {
    // Definir o schema antes de cada query
    await client.query(`SET search_path TO ${SCHEMA}`)
    const result = await client.query(text, params)
    return result
  } finally {
    client.release()
  }
}

export async function getClient() {
  return await pool.connect()
}

export default pool
