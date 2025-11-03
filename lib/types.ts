// Types for the property management system

export interface User {
  id: string
  email: string
  name: string
  createdAt: string
}

export interface Property {
  id: string
  title: string
  address: string
  type: "apartment" | "house" | "commercial" | "land"
  status: "available" | "rented" | "maintenance"
  monthlyRent: number
  size: number // in square meters
  bedrooms?: number
  bathrooms?: number
  clientId?: string
  imageUrl?: string
  description?: string
  createdAt: string
  updatedAt: string
}

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  dni: string
  address?: string
  propertyId?: string
  startDate?: string
  endDate?: string
  status: "active" | "inactive"
  createdAt: string
  updatedAt: string
}

export interface Payment {
  id: string
  clientId: string
  propertyId: string
  amount: number
  date: string
  dueDate: string
  status: "paid" | "pending" | "overdue"
  paymentMethod?: "cash" | "transfer" | "card"
  notes?: string
  createdAt: string
}

export interface DashboardStats {
  totalProperties: number
  totalIncome: number
  totalClients: number
  availableProperties: number
  rentedProperties: number
  pendingPayments: number
}
