const { Pool } = require('pg')

const SCHEMA = 'ponto_resenha'

const pool = new Pool({
  host: process.env.DB_HOST || '168.231.93.220',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'gvsoftware',
  user: process.env.DB_USER || 'gvuser',
  password: process.env.DB_PASSWORD || '153045',
  ssl: false,
})

async function main() {
  const client = await pool.connect()
  try {
    await client.query(`SET search_path TO ${SCHEMA}`)

    // Tabela de historico de receita (persiste valores quando pedidos sao excluidos)
    await client.query(`
      CREATE TABLE IF NOT EXISTS revenue_history (
        id SERIAL PRIMARY KEY,
        date DATE NOT NULL,
        total_revenue DECIMAL(10,2) NOT NULL DEFAULT 0,
        total_orders INTEGER NOT NULL DEFAULT 0,
        total_delivery INTEGER NOT NULL DEFAULT 0,
        total_dinein INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `)

    // Adicionar coluna status 'fiado' se nao existir - alterar constraint se necessario
    // Apenas garantir que a coluna status aceita 'fiado' como valor
    await client.query(`
      ALTER TABLE orders ADD COLUMN IF NOT EXISTS is_fiado BOOLEAN DEFAULT FALSE
    `)

    console.log('Tabela revenue_history criada com sucesso!')
    console.log('Coluna is_fiado adicionada a tabela orders!')
  } catch (error) {
    console.error('Erro:', error)
  } finally {
    client.release()
    await pool.end()
  }
}

main()
