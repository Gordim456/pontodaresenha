"use client"

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'

export function LocationSection() {
  const handleOpenMaps = () => {
    window.open('https://maps.google.com/?q=Ponto+da+Resenha+Petiscaria', '_blank')
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-12"
    >
      <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">
        Nossa Localizacao
      </h2>
      
      <Card className="overflow-hidden border-border/50 bg-card">
        <CardContent className="p-0">
          <div className="grid md:grid-cols-2">
            {/* Map placeholder with logo */}
            <div className="relative aspect-video bg-secondary/30 md:aspect-auto md:min-h-[300px]">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src="/logo.png"
                    alt="Ponto da Resenha"
                    width={96}
                    height={96}
                    className="h-24 w-24 rounded-full border-4 border-primary shadow-xl shadow-primary/20 object-cover"
                  />
                </motion.div>
                <div className="text-center">
                  <p className="font-serif text-lg font-bold text-foreground">Ponto da Resenha</p>
                  <p className="text-xs font-medium tracking-widest uppercase text-primary">Petiscaria</p>
                </div>
              </div>
            </div>
            
            {/* Info */}
            <div className="flex flex-col justify-center gap-5 p-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-card-foreground">Endereco</h3>
                  <p className="text-sm text-muted-foreground">
                    Rua Exemplo, 123 - Centro<br />
                    Cidade - Estado
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-card-foreground">Horario</h3>
                  <p className="text-sm text-muted-foreground">
                    Terca a Domingo: 18h as 00h<br />
                    Segunda: Fechado
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-card-foreground">Telefone</h3>
                  <p className="text-sm text-muted-foreground">
                    (00) 00000-0000
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.02 }} 
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Button 
                  onClick={handleOpenMaps}
                  className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <ExternalLink className="h-4 w-4" />
                  Abrir no Google Maps
                </Button>
              </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.section>
  )
}
