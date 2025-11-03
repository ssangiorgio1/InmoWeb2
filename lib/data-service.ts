import type { Property, Client, Payment, DashboardStats } from "./types"
import { mockProperties, mockClients, mockPayments } from "./mock-data"

export class DataService {
  // PROPERTIES
  static getProperties(): Property[] {
    return [...mockProperties]
  }

  static getProperty(id: string): Property | null {
    return mockProperties.find((p) => p.id === id) || null
  }

  static addProperty(property: Omit<Property, "id" | "createdAt" | "updatedAt">): Property {
    const newProperty: Property = {
      ...property,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockProperties.push(newProperty)
    return newProperty
  }

  static updateProperty(id: string, updates: Partial<Property>): Property {
    const index = mockProperties.findIndex((p) => p.id === id)
    if (index === -1) throw new Error("Property not found")

    mockProperties[index] = {
      ...mockProperties[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    return mockProperties[index]
  }

  static deleteProperty(id: string): void {
    const index = mockProperties.findIndex((p) => p.id === id)
    if (index !== -1) {
      mockProperties.splice(index, 1)
    }
  }

  // CLIENTS
  static getClients(): Client[] {
    return [...mockClients]
  }

  static getClient(id: string): Client | null {
    return mockClients.find((c) => c.id === id) || null
  }

  static addClient(client: Omit<Client, "id" | "createdAt" | "updatedAt">): Client {
    const newClient: Client = {
      ...client,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockClients.push(newClient)
    return newClient
  }

  static updateClient(id: string, updates: Partial<Client>): Client {
    const index = mockClients.findIndex((c) => c.id === id)
    if (index === -1) throw new Error("Client not found")

    mockClients[index] = {
      ...mockClients[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    return mockClients[index]
  }

  static deleteClient(id: string): void {
    const index = mockClients.findIndex((c) => c.id === id)
    if (index !== -1) {
      mockClients.splice(index, 1)
    }
  }

  // PAYMENTS
  static getPayments(): Payment[] {
    return [...mockPayments]
  }

  static getPayment(id: string): Payment | null {
    return mockPayments.find((p) => p.id === id) || null
  }

  static getPaymentsByClient(clientId: string): Payment[] {
    return mockPayments.filter((p) => p.clientId === clientId)
  }

  static getPaymentsByProperty(propertyId: string): Payment[] {
    return mockPayments.filter((p) => p.propertyId === propertyId)
  }

  static addPayment(payment: Omit<Payment, "id" | "createdAt">): Payment {
    const newPayment: Payment = {
      ...payment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    mockPayments.push(newPayment)
    return newPayment
  }

  static updatePayment(id: string, updates: Partial<Payment>): Payment {
    const index = mockPayments.findIndex((p) => p.id === id)
    if (index === -1) throw new Error("Payment not found")

    mockPayments[index] = {
      ...mockPayments[index],
      ...updates,
    }
    return mockPayments[index]
  }

  static deletePayment(id: string): void {
    const index = mockPayments.findIndex((p) => p.id === id)
    if (index !== -1) {
      mockPayments.splice(index, 1)
    }
  }

  // DASHBOARD STATS
  static getDashboardStats(): DashboardStats {
    const totalProperties = mockProperties.length
    const rentedProperties = mockProperties.filter((p) => p.status === "rented").length
    const totalClients = mockClients.length
    const activeClients = mockClients.filter((c) => c.status === "active").length

    const totalIncome = mockPayments
      .filter((p) => p.status === "paid")
      .reduce((sum, payment) => sum + payment.amount, 0)

    const pendingPayments = mockPayments.filter((p) => p.status === "pending").length

    return {
      totalProperties,
      rentedProperties,
      availableProperties: totalProperties - rentedProperties,
      totalClients,
      activeClients,
      totalIncome,
      pendingPayments,
    }
  }

  // IMAGE UPLOAD
  static async uploadImage(file: File): Promise<string> {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        resolve(reader.result as string)
      }
      reader.readAsDataURL(file)
    })
  }
}
