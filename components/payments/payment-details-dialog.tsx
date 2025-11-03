"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Calendar, CreditCard, User, Home } from "lucide-react"
import type { Payment } from "@/lib/types"
import { DataService } from "@/lib/data-service"

interface PaymentDetailsDialogProps {
  payment: Payment | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PaymentDetailsDialog({ payment, open, onOpenChange }: PaymentDetailsDialogProps) {
  if (!payment) return null

  const getClientName = (clientId: string) => {
    const client = DataService.getClient(clientId)
    return client?.name || "Desconocido"
  }

  const getPropertyTitle = (propertyId: string) => {
    const property = DataService.getProperty(propertyId)
    return property?.title || "Desconocida"
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getStatusLabel = (status: Payment["status"]) => {
    const labels = {
      pending: "Pendiente",
      paid: "Pagado",
      overdue: "Vencido",
    }
    return labels[status]
  }

  const getPaymentMethodLabel = (method: Payment["paymentMethod"]) => {
    const labels = {
      cash: "Efectivo",
      transfer: "Transferencia",
      card: "Tarjeta",
      check: "Cheque",
    }
    return labels[method]
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Detalles del Pago</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Pago #{payment.id.slice(-8).toUpperCase()}</h2>
              <Badge
                variant={
                  payment.status === "paid" ? "default" : payment.status === "overdue" ? "destructive" : "secondary"
                }
                className="mt-2"
              >
                {getStatusLabel(payment.status)}
              </Badge>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-5 w-5 text-primary" />
              <p className="text-sm text-muted-foreground">Monto</p>
            </div>
            <p className="text-3xl font-bold text-primary">{formatCurrency(payment.amount)}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Cliente</p>
                <p className="font-medium">{getClientName(payment.clientId)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <Home className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Propiedad</p>
                <p className="font-medium">{getPropertyTitle(payment.propertyId)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Fecha de Vencimiento</p>
                <p className="font-medium">{formatDate(payment.dueDate)}</p>
              </div>
            </div>
            {payment.paymentDate && (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Fecha de Pago</p>
                  <p className="font-medium">{formatDate(payment.paymentDate)}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <CreditCard className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Método de Pago</p>
                <p className="font-medium">{getPaymentMethodLabel(payment.paymentMethod)}</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
