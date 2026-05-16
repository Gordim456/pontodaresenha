import { Pool } from 'pg'

const SCHEMA = 'ponto_resenha'

const pool = new Pool({
  host: '168.231.93.220',
  port: 5432,
  database: 'gvsoftware',
  user: 'gvuser',
  password: '153045',
  ssl: false,
})

async function setupDatabase() {
  const client = await pool.connect()
  
  try {
    console.log('[v0] Conectando ao banco de dados...')
    
    // Criar schema ponto_resenha
    console.log('[v0] Criando schema ponto_resenha...')
    await client.query(`CREATE SCHEMA IF NOT EXISTS ${SCHEMA}`)
    console.log('[v0] Schema ponto_resenha criado')
    
    // Definir o schema como padrao
    await client.query(`SET search_path TO ${SCHEMA}`)
    
    // Dropar tabelas existentes para recriar com estrutura correta
    console.log('[v0] Removendo tabelas antigas...')
    await client.query(`DROP TABLE IF EXISTS ${SCHEMA}.orders CASCADE`)
    await client.query(`DROP TABLE IF EXISTS ${SCHEMA}.customers CASCADE`)
    await client.query(`DROP TABLE IF EXISTS ${SCHEMA}.products CASCADE`)
    await client.query(`DROP TABLE IF EXISTS ${SCHEMA}.categories CASCADE`)
    await client.query(`DROP TABLE IF EXISTS ${SCHEMA}.config CASCADE`)
    console.log('[v0] Tabelas antigas removidas')
    
    // Criar tabela de configuracoes
    await client.query(`
      CREATE TABLE ${SCHEMA}.config (
        id SERIAL PRIMARY KEY,
        key VARCHAR(100) UNIQUE NOT NULL,
        value TEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    console.log('[v0] Tabela config criada')
    
    // Criar tabela de categorias
    await client.query(`
      CREATE TABLE ${SCHEMA}.categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    console.log('[v0] Tabela categories criada')
    
    // Criar tabela de produtos
    await client.query(`
      CREATE TABLE ${SCHEMA}.products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        image VARCHAR(500),
        category VARCHAR(100) NOT NULL,
        available BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    console.log('[v0] Tabela products criada')
    
    // Criar tabela de clientes
    await client.query(`
      CREATE TABLE ${SCHEMA}.customers (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        phone VARCHAR(20),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    console.log('[v0] Tabela customers criada')
    
    // Criar tabela de pedidos
    await client.query(`
      CREATE TABLE ${SCHEMA}.orders (
        id SERIAL PRIMARY KEY,
        customer_id INTEGER REFERENCES ${SCHEMA}.customers(id),
        customer_name VARCHAR(200),
        customer_phone VARCHAR(20),
        customer_address TEXT,
        items JSONB NOT NULL,
        total DECIMAL(10,2) NOT NULL,
        order_type VARCHAR(20) NOT NULL,
        payment_method VARCHAR(20),
        status VARCHAR(20) DEFAULT 'pending',
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    console.log('[v0] Tabela orders criada')
    
    // Inserir configuracoes padrao
    await client.query(`
      INSERT INTO ${SCHEMA}.config (key, value) 
      VALUES 
        ('admin_password', 'admin123'),
        ('whatsapp_number', ''),
        ('delivery_fee', '0')
    `)
    console.log('[v0] Configuracoes padrao inseridas')
    
    // Inserir produtos iniciais
    const initialProducts = [
      // PORCOES
      { name: 'Amendoim', description: 'Porcao de amendoim torrado', price: 20.00, image: '/products/amendoim.jpg', category: 'Porcoes' },
      { name: 'Ovo de Codorna', description: 'Porcao de ovos de codorna', price: 16.00, image: '/products/ovo-codorna.jpg', category: 'Porcoes' },
      { name: 'Azeitona', description: 'Porcao de azeitonas', price: 13.00, image: '/products/azeitona.jpg', category: 'Porcoes' },
      { name: 'Torresmo', description: 'Torresmo crocante', price: 35.00, image: '/products/torresmo.jpg', category: 'Porcoes' },
      { name: 'Tabua de Frios', description: 'Selecao de frios e queijos', price: 55.00, image: '/products/tabua-frios.jpg', category: 'Porcoes' },
      { name: 'Batata Individual', description: 'Porcao individual de batata frita', price: 8.00, image: '/products/batata-frita.jpg', category: 'Porcoes' },
      { name: 'Batata Simples P', description: 'Batata frita - Pequena', price: 22.00, image: '/products/batata-frita.jpg', category: 'Porcoes' },
      { name: 'Batata Simples G', description: 'Batata frita - Grande', price: 30.00, image: '/products/batata-frita.jpg', category: 'Porcoes' },
      { name: 'Batata Cheddar Bacon P', description: 'Batata com cheddar e bacon - Pequena', price: 30.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes' },
      { name: 'Batata Cheddar Bacon G', description: 'Batata com cheddar e bacon - Grande', price: 39.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes' },
      { name: 'Batata Completa P', description: 'Batata completa - Pequena', price: 34.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes' },
      { name: 'Batata Completa G', description: 'Batata completa - Grande', price: 42.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes' },
      { name: 'Anel de Cebola', description: 'Aneis de cebola empanados', price: 27.00, image: '/products/anel-cebola.jpg', category: 'Porcoes' },
      { name: 'Mini Pasteis 8un', description: 'Mini pasteis - 8 unidades', price: 26.00, image: '/products/pastel.jpg', category: 'Porcoes' },
      { name: 'Mini Pasteis 15un', description: 'Mini pasteis - 15 unidades', price: 40.00, image: '/products/pastel.jpg', category: 'Porcoes' },
      { name: 'Quibe', description: 'Porcao de quibe frito', price: 39.00, image: '/products/quibe.jpg', category: 'Porcoes' },
      { name: 'Quibe com Catupiry', description: 'Quibe recheado com catupiry', price: 41.00, image: '/products/quibe.jpg', category: 'Porcoes' },
      { name: 'File de Tilapia', description: 'File de tilapia empanado', price: 60.00, image: '/products/tilapia.jpg', category: 'Porcoes' },
      { name: 'Iscas de Frango', description: 'Iscas de frango empanadas', price: 42.00, image: '/products/frango.jpg', category: 'Porcoes' },
      { name: 'Frango a Passarinho', description: 'Frango frito em pedacos', price: 32.00, image: '/products/frango.jpg', category: 'Porcoes' },
      { name: 'Calabresa Acebolada', description: 'Calabresa grelhada com cebola', price: 40.00, image: '/products/calabresa.jpg', category: 'Porcoes' },
      { name: 'Costelinha de Porco', description: 'Costelinha suina assada', price: 45.00, image: '/products/costelinha.jpg', category: 'Porcoes' },
      { name: 'Contra File', description: 'Porcao de contra file grelhado', price: 70.00, image: '/products/contrafile.jpg', category: 'Porcoes' },
      { name: 'Mandioca Frita', description: 'Mandioca frita crocante', price: 26.00, image: '/products/mandioca.jpg', category: 'Porcoes' },
      // ACOMPANHAMENTOS
      { name: 'Arroz', description: 'Porcao de arroz branco', price: 12.00, image: '/products/arroz.jpg', category: 'Acompanhamentos' },
      { name: 'Feijao', description: 'Porcao de feijao', price: 12.00, image: '/products/feijao.jpg', category: 'Acompanhamentos' },
      { name: 'Vinagrete', description: 'Porcao de vinagrete', price: 4.00, image: '/products/vinagrete.jpg', category: 'Acompanhamentos' },
      // CERVEJAS
      { name: 'Cerveja Lata', description: 'Cerveja lata 350ml', price: 5.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
      { name: 'Cerveja 600ml Original', description: 'Cerveja Original 600ml', price: 12.00, image: '/products/cerveja-600.jpg', category: 'Cervejas' },
      { name: 'Cerveja 600ml Brahma', description: 'Cerveja Brahma 600ml', price: 11.00, image: '/products/cerveja-600.jpg', category: 'Cervejas' },
      { name: 'Cerveja 600ml Skol', description: 'Cerveja Skol 600ml', price: 10.00, image: '/products/cerveja-600.jpg', category: 'Cervejas' },
      // BEBIDAS
      { name: 'Agua', description: 'Agua mineral 500ml', price: 2.50, image: '/products/agua.jpg', category: 'Bebidas' },
      { name: 'Agua com Gas', description: 'Agua mineral com gas 500ml', price: 3.00, image: '/products/agua.jpg', category: 'Bebidas' },
      // SUCOS
      { name: 'Suco Copo', description: 'Suco natural - copo', price: 10.00, image: '/products/suco.jpg', category: 'Sucos' },
      { name: 'Suco 1L', description: 'Suco natural - 1 litro', price: 20.00, image: '/products/suco.jpg', category: 'Sucos' },
      { name: 'Suco 1,5L', description: 'Suco natural - 1,5 litros', price: 25.00, image: '/products/suco.jpg', category: 'Sucos' },
      // CAIPIRINHAS
      { name: 'Caipirinha Maracuja', description: 'Caipirinha de maracuja', price: 20.00, image: '/products/caipirinha.jpg', category: 'Caipirinhas' },
      { name: 'Caipirinha Limao', description: 'Caipirinha tradicional de limao', price: 15.00, image: '/products/caipirinha.jpg', category: 'Caipirinhas' },
      // DOSES
      { name: 'Dose Whisky', description: 'Dose de whisky', price: 25.00, image: '/products/dose-whisky.jpg', category: 'Doses' },
      { name: 'Dose Campari', description: 'Dose de campari', price: 20.00, image: '/products/dose-whisky.jpg', category: 'Doses' },
      { name: 'Dose Jurupinga', description: 'Dose de jurupinga', price: 17.00, image: '/products/dose-whisky.jpg', category: 'Doses' },
      // REFRIGERANTES
      { name: 'Refrigerante Lata', description: 'Refrigerante lata 350ml', price: 5.00, image: '/products/refrigerante.jpg', category: 'Refrigerantes' },
      { name: 'Refrigerante 600ml', description: 'Refrigerante garrafa 600ml', price: 8.00, image: '/products/refrigerante.jpg', category: 'Refrigerantes' },
      { name: 'Refrigerante 2L', description: 'Refrigerante garrafa 2 litros', price: 10.00, image: '/products/refrigerante.jpg', category: 'Refrigerantes' },
      { name: 'H2O', description: 'H2O 500ml', price: 6.00, image: '/products/agua.jpg', category: 'Refrigerantes' },
      { name: 'Coca-Cola Lata', description: 'Coca-Cola lata 350ml', price: 5.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
      { name: 'Coca-Cola 600ml', description: 'Coca-Cola garrafa 600ml', price: 8.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
      { name: 'Coca-Cola 1L', description: 'Coca-Cola garrafa 1 litro', price: 10.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
      { name: 'Coca-Cola 2L', description: 'Coca-Cola garrafa 2 litros', price: 14.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
      { name: 'Coca-Cola 2,5L', description: 'Coca-Cola garrafa 2,5 litros', price: 15.50, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
    ]
    
    for (const product of initialProducts) {
      await client.query(
        `INSERT INTO ${SCHEMA}.products (name, description, price, image, category) VALUES ($1, $2, $3, $4, $5)`,
        [product.name, product.description, product.price, product.image, product.category]
      )
    }
    console.log('[v0] Produtos iniciais inseridos')
    
    console.log('[v0] Banco de dados configurado com sucesso no schema ponto_resenha!')
    
  } catch (error) {
    console.error('[v0] Erro ao configurar banco:', error)
    throw error
  } finally {
    client.release()
    await pool.end()
  }
}

setupDatabase()
