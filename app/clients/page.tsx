"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DataService } from "@/lib/data-service"
import { Users, Search, Mail, Phone, Award as IdCard, Home, Calendar } from "lucide-react"
import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ClientFormDialog } from "@/components/clients/client-form-dialog"
import { ClientDetailsDialog } from "@/components/clients/client-details-dialog"
import type { Client } from "@/lib/types"

export default function ClientsPage() {
  const allClients = DataService.getClients()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [showClientDialog, setShowClientDialog] = useState(false)
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [editingClient, setEditingClient] = useState<Client | undefined>(undefined)
  const [refreshKey, setRefreshKey] = useState(0)

  const filteredClients = allClients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.dni.includes(searchTerm)
    const matchesStatus = statusFilter === "all" || client.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getPropertyTitle = (propertyId?: string) => {
    if (!propertyId) return null
    const property = DataService.getProperty(propertyId)
    return property?.title
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A"
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const handleClientSaved = () => {
    setRefreshKey((prev) => prev + 1)
    setEditingClient(undefined)
  }

  const handleEdit = (client: Client) => {
    setEditingClient(client)
    setShowClientDialog(true)
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6" key={refreshKey}>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Clientes</h1>
              <p className="text-muted-foreground">Gestiona la información de tus clientes</p>
            </div>
            <Button
              onClick={() => {
                setEditingClient(undefined)
                setShowClientDialog(true)
              }}
            >
              <Users className="h-4 w-4 mr-2" />
              Nuevo Cliente
            </Button>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 md:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nombre, email o DNI..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los estados</SelectItem>
                    <SelectItem value="active">Activos</SelectItem>
                    <SelectItem value="inactive">Inactivos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Clients List */}
          <div className="grid gap-4">
            {filteredClients.map((client) => (
              <Card key={client.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0 space-y-3">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-lg">{client.name}</h3>
                            <Badge variant={client.status === "active" ? "default" : "secondary"}>
                              {client.status === "active" ? "Activo" : "Inactivo"}
                            </Badge>
                          </div>
                        </div>

                        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Mail className="h-4 w-4 flex-shrink-0" />
                            <span className="truncate">{client.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Phone className="h-4 w-4 flex-shrink-0" />
                            <span>{client.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <IdCard className="h-4 w-4 flex-shrink-0" />
                            <span>DNI: {client.dni}</span>
                          </div>
                        </div>

                        {client.propertyId && (
                          <div className="space-y-2 pt-2 border-t">
                            <div className="flex items-center gap-2 text-sm">
                              <Home className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                              <span className="font-medium">{getPropertyTitle(client.propertyId)}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>Inicio: {formatDate(client.startDate)}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>Fin: {formatDate(client.endDate)}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 lg:flex-col">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 lg:flex-none bg-transparent"
                        onClick={() => setSelectedClient(client)}
                      >
                        Ver detalles
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 lg:flex-none bg-transparent"
                        onClick={() => handleEdit(client)}
                      >
                        Editar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredClients.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No se encontraron clientes</h3>
                <p className="text-muted-foreground">Intenta ajustar los filtros de búsqueda</p>
              </CardContent>
            </Card>
          )}
        </div>

        <ClientFormDialog
          open={showClientDialog}
          onOpenChange={(open) => {
            setShowClientDialog(open)
            if (!open) setEditingClient(undefined)
          }}
          onSuccess={handleClientSaved}
          client={editingClient}
        />
        <ClientDetailsDialog
          client={selectedClient}
          open={selectedClient !== null}
          onOpenChange={(open) => !open && setSelectedClient(null)}
        />
      </DashboardLayout>
    </AuthGuard>
  )
}
