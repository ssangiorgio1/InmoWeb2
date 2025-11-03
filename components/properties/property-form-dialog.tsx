"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { DataService } from "@/lib/data-service"
import type { Property } from "@/lib/types"

interface PropertyFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
  property?: Property | null
}

export function PropertyFormDialog({ open, onOpenChange, onSuccess, property }: PropertyFormDialogProps) {
  const [formData, setFormData] = useState({
    title: property?.title || "",
    address: property?.address || "",
    type: (property?.type || "apartment") as Property["type"],
    status: (property?.status || "available") as Property["status"],
    monthlyRent: property?.monthlyRent?.toString() || "",
    size: property?.size?.toString() || "",
    bedrooms: property?.bedrooms?.toString() || "",
    bathrooms: property?.bathrooms?.toString() || "",
    description: property?.description || "",
    imageUrl: property?.imageUrl || "",
  })
  const [uploading, setUploading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, imageUrl: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)

    try {
      let imageUrl = formData.imageUrl

      if (imageFile) {
        imageUrl = await DataService.uploadImage(imageFile)
      }

      const propertyData = {
        title: formData.title,
        address: formData.address,
        type: formData.type,
        status: formData.status,
        monthlyRent: Number.parseFloat(formData.monthlyRent),
        size: Number.parseFloat(formData.size),
        bedrooms: formData.bedrooms ? Number.parseInt(formData.bedrooms) : undefined,
        bathrooms: formData.bathrooms ? Number.parseInt(formData.bathrooms) : undefined,
        description: formData.description || undefined,
        imageUrl: imageUrl || undefined,
      }

      if (property) {
        await DataService.updateProperty(property.id, propertyData)
      } else {
        await DataService.addProperty(propertyData)
      }

      onSuccess()
      onOpenChange(false)
      setFormData({
        title: "",
        address: "",
        type: "apartment",
        status: "available",
        monthlyRent: "",
        size: "",
        bedrooms: "",
        bathrooms: "",
        description: "",
        imageUrl: "",
      })
      setImageFile(null)
    } catch (error) {
      console.error("Error saving property:", error)
      alert("Error al guardar la propiedad")
    } finally {
      setUploading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{property ? "Editar Propiedad" : "Nueva Propiedad"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Título *</Label>
              <Input
                id="title"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Ej: Apartamento Moderno"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Tipo *</Label>
              <Select
                value={formData.type}
                onValueChange={(value: Property["type"]) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="apartment">Apartamento</SelectItem>
                  <SelectItem value="house">Casa</SelectItem>
                  <SelectItem value="commercial">Comercial</SelectItem>
                  <SelectItem value="land">Terreno</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Dirección *</Label>
            <Input
              id="address"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Ej: Calle Principal 123"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="monthlyRent">Renta Mensual (USD) *</Label>
              <Input
                id="monthlyRent"
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.monthlyRent}
                onChange={(e) => setFormData({ ...formData, monthlyRent: e.target.value })}
                placeholder="1200"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="size">Tamaño (m²) *</Label>
              <Input
                id="size"
                type="number"
                required
                min="0"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                placeholder="85"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="bedrooms">Habitaciones</Label>
              <Input
                id="bedrooms"
                type="number"
                min="0"
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                placeholder="2"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bathrooms">Baños</Label>
              <Input
                id="bathrooms"
                type="number"
                min="0"
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                placeholder="1"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Estado *</Label>
              <Select
                value={formData.status}
                onValueChange={(value: Property["status"]) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Disponible</SelectItem>
                  <SelectItem value="rented">Rentada</SelectItem>
                  <SelectItem value="maintenance">Mantenimiento</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descripción de la propiedad..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Imagen de la Propiedad</Label>
            <div className="space-y-2">
              <Input id="image" type="file" accept="image/*" onChange={handleImageChange} disabled={uploading} />
              <p className="text-xs text-muted-foreground">Sube una imagen o ingresa una URL abajo</p>
            </div>
            {formData.imageUrl && (
              <div className="mt-2">
                <img
                  src={formData.imageUrl || "/placeholder.svg"}
                  alt="Preview"
                  className="h-32 w-full object-cover rounded-md"
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">O ingresa URL de Imagen</Label>
            <Input
              id="imageUrl"
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              placeholder="https://ejemplo.com/imagen.jpg"
              disabled={uploading}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={uploading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={uploading}>
              {uploading ? "Guardando..." : property ? "Actualizar Propiedad" : "Crear Propiedad"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
