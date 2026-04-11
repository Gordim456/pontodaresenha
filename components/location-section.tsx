"use client"

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, ExternalLink, Instagram, Star } from 'lucide-react'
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
      className="mt-12 lg:mt-20"
    >
      {/* Section Header */}
      <div className="mb-8 lg:mb-12 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-2xl lg:text-4xl font-bold text-foreground mb-2"
        >
          Visite-nos
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground lg:text-lg"
        >
          Venha conhecer o melhor lugar para a sua resenha
        </motion.p>
      </div>
      
      <Card className="overflow-hidden border-border/50 bg-card shadow-xl">
        <CardContent className="p-0">
          <div className="grid lg:grid-cols-5">
            {/* Map placeholder with logo - larger on desktop */}
            <div className="relative aspect-video lg:aspect-auto lg:col-span-2 bg-gradient-to-br from-secondary/50 to-secondary/20">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 lg:gap-6">
                {/* Decorative rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="h-40 w-40 lg:h-56 lg:w-56 rounded-full border border-primary/20"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.2, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </div>
                
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="absolute -inset-2 rounded-full bg-primary/20 blur-xl" />
                  <Image
                    src="/logo.png"
                    alt="Ponto da Resenha"
                    width={120}
                    height={120}
                    className="relative h-24 w-24 lg:h-32 lg:w-32 rounded-full border-4 border-primary shadow-2xl shadow-primary/30 object-cover"
                  />
                </motion.div>
                <div className="text-center relative">
                  <p className="font-serif text-xl lg:text-2xl font-bold text-foreground">Ponto da Resenha</p>
                  <p className="text-xs lg:text-sm font-semibold tracking-[0.2em] uppercase text-primary mt-1">Petiscaria</p>
                  
                  {/* Rating */}
                  <div className="flex items-center justify-center gap-1 mt-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                    <span className="ml-2 text-sm text-muted-foreground">5.0</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Info - 3 columns on desktop */}
            <div className="lg:col-span-3 flex flex-col justify-center gap-6 p-6 lg:p-10">
              <div className="grid sm:grid-cols-2 gap-6">
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground lg:text-lg">Endereco</h3>
                    <p className="text-sm lg:text-base text-muted-foreground mt-1">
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
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground lg:text-lg">Horario</h3>
                    <p className="text-sm lg:text-base text-muted-foreground mt-1">
                      Terca a Domingo: 18h as 00h<br />
                      <span className="text-destructive">Segunda: Fechado</span>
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
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground lg:text-lg">Telefone</h3>
                    <p className="text-sm lg:text-base text-muted-foreground mt-1">
                      (00) 00000-0000
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-orange-500/20">
                    <Instagram className="h-6 w-6 text-pink-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground lg:text-lg">Instagram</h3>
                    <a 
                      href="https://instagram.com/pontodaresenha" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm lg:text-base text-primary hover:underline mt-1 inline-block"
                    >
                      @pontodaresenha
                    </a>
                  </div>
                </motion.div>
              </div>
              
              {/* Action buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-3 pt-2"
              >
                <Button 
                  onClick={handleOpenMaps}
                  className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-12 lg:h-14 text-base font-semibold shadow-lg shadow-primary/25"
                >
                  <ExternalLink className="h-5 w-5" />
                  Abrir no Google Maps
                </Button>
                <Button 
                  variant="outline"
                  className="flex-1 gap-2 border-border h-12 lg:h-14 text-base font-semibold"
                  onClick={() => window.open('tel:+5500000000000')}
                >
                  <Phone className="h-5 w-5" />
                  Ligar Agora
                </Button>
              </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.section>
  )
}
