"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DataService } from "@/lib/data-service"
import { Building2, Search, MapPin, Bed, Bath, Maximize, Pencil } from "lucide-react"
import { useState, useEffect } from "react"
import type { Property, Client } from "@/lib/types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PropertyFormDialog } from "@/components/properties/property-form-dialog"
import { PropertyDetailsDialog } from "@/components/properties/property-details-dialog"

export default function PropertiesPage() {
  const [allProperties, setAllProperties] = useState<Property[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [showPropertyDialog, setShowPropertyDialog] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [editingProperty, setEditingProperty] = useState<Property | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [properties, clientsData] = await Promise.all([DataService.getProperties(), DataService.getClients()])
      setAllProperties(properties)
      setClients(clientsData)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredProperties = allProperties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || property.status === statusFilter
    const matchesType = typeFilter === "all" || property.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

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

  const getClientName = (clientId?: string) => {
    if (!clientId) return null
    const client = clients.find((c) => c.id === clientId)
    return client?.name
  }

  const handlePropertySaved = () => {
    loadData()
  }

  const handleEdit = (property: Property) => {
    setEditingProperty(property)
    setShowPropertyDialog(true)
  }

  const handleDialogClose = (open: boolean) => {
    setShowPropertyDialog(open)
    if (!open) {
      setEditingProperty(null)
    }
  }

  if (loading) {
    return (
      <AuthGuard>
        <DashboardLayout>
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">Cargando propiedades...</p>
          </div>
        </DashboardLayout>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Propiedades</h1>
              <p className="text-muted-foreground">Gestiona todas tus propiedades</p>
            </div>
            <Button onClick={() => setShowPropertyDialog(true)}>
              <Building2 className="h-4 w-4 mr-2" />
              Nueva Propiedad
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 md:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por título o dirección..."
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
                    <SelectItem value="available">Disponible</SelectItem>
                    <SelectItem value="rented">Rentada</SelectItem>
                    <SelectItem value="maintenance">Mantenimiento</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los tipos</SelectItem>
                    <SelectItem value="apartment">Apartamento</SelectItem>
                    <SelectItem value="house">Casa</SelectItem>
                    <SelectItem value="commercial">Comercial</SelectItem>
                    <SelectItem value="land">Terreno</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-muted">
                  {property.imageUrl ? (
                    <img
                      src={property.imageUrl || "/placeholder.svg"}
                      alt={property.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center">
                      <Building2 className="h-12 w-12 text-muted-foreground" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <Badge variant={property.status === "available" ? "default" : "secondary"} className="shadow-sm">
                      {getStatusLabel(property.status)}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg line-clamp-1">{property.title}</h3>
                      <div className="flex items-start gap-1 text-sm text-muted-foreground mt-1">
                        <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-1">{property.address}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Badge variant="outline" className="font-normal">
                        {getTypeLabel(property.type)}
                      </Badge>
                      {property.bedrooms && (
                        <div className="flex items-center gap-1">
                          <Bed className="h-4 w-4" />
                          <span>{property.bedrooms}</span>
                        </div>
                      )}
                      {property.bathrooms && (
                        <div className="flex items-center gap-1">
                          <Bath className="h-4 w-4" />
                          <span>{property.bathrooms}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Maximize className="h-4 w-4" />
                        <span>{property.size}m²</span>
                      </div>
                    </div>

                    {property.clientId && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Cliente: </span>
                        <span className="font-medium">{getClientName(property.clientId)}</span>
                      </div>
                    )}

                    <div className="pt-3 border-t flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">Renta mensual</p>
                        <p className="text-xl font-bold">{formatCurrency(property.monthlyRent)}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(property)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => setSelectedProperty(property)}>
                          Ver
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No se encontraron propiedades</h3>
                <p className="text-muted-foreground">Intenta ajustar los filtros de búsqueda</p>
              </CardContent>
            </Card>
          )}
        </div>

        <PropertyFormDialog
          open={showPropertyDialog}
          onOpenChange={handleDialogClose}
          onSuccess={handlePropertySaved}
          property={editingProperty}
        />
        <PropertyDetailsDialog
          property={selectedProperty}
          open={selectedProperty !== null}
          onOpenChange={(open) => !open && setSelectedProperty(null)}
        />
      </DashboardLayout>
    </AuthGuard>
  )
}
