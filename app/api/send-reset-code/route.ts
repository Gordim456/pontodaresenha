import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

// Email fixo do proprietario (deve ser o email verificado no Resend)
const OWNER_EMAIL = 'contato.gvsoftware@gmail.com'

// Armazena codigos temporarios em memoria (em producao, usar banco de dados)
const resetCodes = new Map<string, { code: string; expires: number }>()

export async function POST(request: Request) {
  try {
    const { action } = await request.json()

    if (action === 'send') {
      // Gera codigo de 6 digitos
      const code = Math.floor(100000 + Math.random() * 900000).toString()
      
      // Expira em 10 minutos
      const expires = Date.now() + 10 * 60 * 1000
      
      // Salva o codigo (usando email fixo do proprietario)
      resetCodes.set(OWNER_EMAIL, { code, expires })

      // Envia email para o proprietario
      const { error } = await resend.emails.send({
        from: 'Ponto da Resenha <onboarding@resend.dev>',
        to: OWNER_EMAIL,
        subject: 'Codigo de Recuperacao de Senha - Ponto da Resenha',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #d4a853; margin: 0;">Ponto da Resenha</h1>
              <p style="color: #666; margin: 5px 0;">Petiscaria</p>
            </div>
            
            <div style="background: #1a1a1a; border-radius: 12px; padding: 30px; text-align: center;">
              <h2 style="color: #fff; margin: 0 0 10px;">Codigo de Recuperacao</h2>
              <p style="color: #999; margin: 0 0 25px;">Use o codigo abaixo para redefinir sua senha:</p>
              
              <div style="background: #2a2a2a; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
                <span style="font-size: 32px; font-weight: bold; color: #d4a853; letter-spacing: 8px;">${code}</span>
              </div>
              
              <p style="color: #666; font-size: 12px; margin: 0;">
                Este codigo expira em <strong>10 minutos</strong>.<br>
                Se voce nao solicitou este codigo, ignore este email.
              </p>
            </div>
          </div>
        `
      })

      if (error) {
        console.error('Erro ao enviar email:', error)
        return NextResponse.json({ success: false, error: 'Erro ao enviar email' }, { status: 500 })
      }

      return NextResponse.json({ success: true, message: 'Codigo enviado para o email' })
    }

    if (action === 'verify') {
      const { code } = await request.json()
      const stored = resetCodes.get(OWNER_EMAIL)

      if (!stored) {
        return NextResponse.json({ success: false, error: 'Codigo nao encontrado. Solicite um novo.' }, { status: 400 })
      }

      if (Date.now() > stored.expires) {
        resetCodes.delete(OWNER_EMAIL)
        return NextResponse.json({ success: false, error: 'Codigo expirado. Solicite um novo.' }, { status: 400 })
      }

      if (stored.code !== code) {
        return NextResponse.json({ success: false, error: 'Codigo incorreto.' }, { status: 400 })
      }

      // Codigo valido - remove da memoria
      resetCodes.delete(OWNER_EMAIL)
      return NextResponse.json({ success: true, message: 'Codigo verificado com sucesso' })
    }

    return NextResponse.json({ success: false, error: 'Acao invalida' }, { status: 400 })
  } catch (error) {
    console.error('Erro na API:', error)
    return NextResponse.json({ success: false, error: 'Erro interno' }, { status: 500 })
  }
}
