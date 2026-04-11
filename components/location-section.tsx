"use client"

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export function LocationSection() {
  const handleOpenMaps = () => {
    window.open('https://maps.google.com/?q=Av.+Paulista,+1000+-+São+Paulo', '_blank')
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
        Nossa Localização
      </h2>
      
      <Card className="overflow-hidden border-border bg-card">
        <CardContent className="p-0">
          <div className="grid md:grid-cols-2">
            {/* Map placeholder */}
            <div className="relative aspect-video bg-secondary md:aspect-auto">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <MapPin className="h-12 w-12 text-primary" />
                  <span className="text-sm">Mapa</span>
                </div>
              </div>
            </div>
            
            {/* Info */}
            <div className="flex flex-col justify-center gap-6 p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-card-foreground">Endereço</h3>
                  <p className="text-sm text-muted-foreground">
                    Av. Paulista, 1000 - Bela Vista<br />
                    São Paulo - SP, 01310-100
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-card-foreground">Horário</h3>
                  <p className="text-sm text-muted-foreground">
                    Segunda a Sábado: 10h às 22h<br />
                    Domingo: 12h às 20h
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-card-foreground">Telefone</h3>
                  <p className="text-sm text-muted-foreground">
                    (11) 99999-9999
                  </p>
                </div>
              </div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  onClick={handleOpenMaps}
                  className="w-full gap-2 bg-primary text-primary-foreground"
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
