"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataService } from "@/lib/data-service"
import { Building2, DollarSign, Users, TrendingUp, Home, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  const stats = DataService.getDashboardStats()
  const properties = DataService.getProperties()
  const payments = DataService.getPayments()

  // Get recent properties
  const recentProperties = properties.slice(0, 3)

  // Get recent payments
  const recentPayments = payments
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const getClientName = (clientId: string) => {
    const client = DataService.getClient(clientId)
    return client?.name || "N/A"
  }

  const getPropertyTitle = (propertyId: string) => {
    const property = DataService.getProperty(propertyId)
    return property?.title || "N/A"
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">Resumen general de tu sistema de gestión</p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Propiedades</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalProperties}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stats.rentedProperties} rentadas, {stats.availableProperties} disponibles
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(stats.totalIncome)}</div>
                <p className="text-xs text-muted-foreground mt-1">Pagos recibidos</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Clientes Activos</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalClients}</div>
                <p className="text-xs text-muted-foreground mt-1">Con contratos vigentes</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Pagos Pendientes</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.pendingPayments}</div>
                <p className="text-xs text-muted-foreground mt-1">Requieren atención</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Recent Properties */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Home className="h-5 w-5" />
                  Propiedades Recientes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentProperties.map((property) => (
                    <div key={property.id} className="flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0">
                      <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        {property.imageUrl ? (
                          <img
                            src={property.imageUrl || "/placeholder.svg"}
                            alt={property.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center">
                            <Building2 className="h-6 w-6 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{property.title}</p>
                        <p className="text-sm text-muted-foreground truncate">{property.address}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={property.status === "rented" ? "default" : "secondary"} className="text-xs">
                            {property.status === "rented" ? "Rentada" : "Disponible"}
                          </Badge>
                          <span className="text-sm font-semibold">{formatCurrency(property.monthlyRent)}/mes</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Payments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Pagos Recientes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPayments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between pb-4 border-b last:border-0 last:pb-0"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{getClientName(payment.clientId)}</p>
                        <p className="text-sm text-muted-foreground truncate">{getPropertyTitle(payment.propertyId)}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Vence: {new Date(payment.dueDate).toLocaleDateString("es-ES")}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1 ml-4">
                        <span className="font-semibold">{formatCurrency(payment.amount)}</span>
                        <Badge
                          variant={
                            payment.status === "paid"
                              ? "default"
                              : payment.status === "pending"
                                ? "secondary"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {payment.status === "paid"
                            ? "Pagado"
                            : payment.status === "pending"
                              ? "Pendiente"
                              : "Vencido"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
