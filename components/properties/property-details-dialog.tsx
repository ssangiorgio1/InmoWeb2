"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, Bed, Bath, Maximize, DollarSign, User } from "lucide-react"
import type { Property } from "@/lib/types"
import { DataService } from "@/lib/data-service"

interface PropertyDetailsDialogProps {
  property: Property | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PropertyDetailsDialog({ property, open, onOpenChange }: PropertyDetailsDialogProps) {
  if (!property) return null

  const getStatusLabel = (status: Property["status"]) => {
    const labels = {
      available: "Disponible",
      rented: "Rentada",
      maintenance: "Mantenimiento",
    }
    return labels[status]
  }

  const getTypeLabel = (type: Property["type"]) => {
    const labels = {
      apartment: "Apartamento",
      house: "Casa",
      commercial: "Comercial",
      land: "Terreno",
    }
    return labels[type]
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const getClientName = (clientId?: string) => {
    if (!clientId) return null
    const client = DataService.getClient(clientId)
    return client?.name
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Detalles de la Propiedad</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {property.imageUrl && (
            <div className="relative h-64 rounded-lg overflow-hidden bg-muted">
              <img
                src={property.imageUrl || "/placeholder.svg"}
                alt={property.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">{property.title}</h2>
                <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{property.address}</span>
                </div>
              </div>
              <Badge variant={property.status === "available" ? "default" : "secondary"}>
                {getStatusLabel(property.status)}
              </Badge>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Building2 className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Tipo</p>
                  <p className="font-medium">{getTypeLabel(property.type)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Maximize className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Tamaño</p>
                  <p className="font-medium">{property.size} m²</p>
                </div>
              </div>
              {property.bedrooms && (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Bed className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Habitaciones</p>
                    <p className="font-medium">{property.bedrooms}</p>
                  </div>
                </div>
              )}
              {property.bathrooms && (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Bath className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Baños</p>
                    <p className="font-medium">{property.bathrooms}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="h-5 w-5 text-primary" />
                <p className="text-sm text-muted-foreground">Renta Mensual</p>
              </div>
              <p className="text-3xl font-bold text-primary">{formatCurrency(property.monthlyRent)}</p>
            </div>

            {property.clientId && (
              <div className="p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2 mb-1">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Cliente Actual</p>
                </div>
                <p className="font-medium">{getClientName(property.clientId)}</p>
              </div>
            )}

            {property.description && (
              <div>
                <h3 className="font-semibold mb-2">Descripción</h3>
                <p className="text-muted-foreground leading-relaxed">{property.description}</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
