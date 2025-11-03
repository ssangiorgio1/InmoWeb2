"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { logout, getCurrentUser } from "@/lib/auth"
import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const navigation = [
  { name: "Inicio", href: "/dashboard" },
  { name: "Propiedades", href: "/properties" },
  { name: "Clientes", href: "/clients" },
  { name: "Pagos", href: "/payments" },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const user = getCurrentUser()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-sidebar">
      <div className="flex h-20 items-center px-8 border-b border-sidebar-border">
        <span className="text-xl font-light tracking-tight text-sidebar-foreground">Propiedades</span>
      </div>

      <nav className="flex-1 px-6 py-8">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-4 py-3 text-sm font-light tracking-wide transition-colors rounded-sm",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent",
                )}
              >
                {item.name}
              </Link>
            )
          })}
        </div>
      </nav>

      <div className="border-t border-sidebar-border p-6">
        <div className="mb-4 px-4">
          <p className="text-sm font-light text-sidebar-foreground">{user?.name}</p>
          <p className="text-xs text-sidebar-foreground/50 mt-0.5">{user?.email}</p>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start px-4 text-sm font-light hover:bg-sidebar-accent"
          onClick={handleLogout}
        >
          Salir
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Sidebar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex h-16 items-center gap-4 border-b bg-background px-6">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <svg width="18" height="18" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M1.5 3C1.22386 3 1 3.22386 1 3.5C1 3.77614 1.22386 4 1.5 4H13.5C13.7761 4 14 3.77614 14 3.5C14 3.22386 13.7761 3 13.5 3H1.5ZM1 7.5C1 7.22386 1.22386 7 1.5 7H13.5C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5ZM1 11.5C1 11.2239 1.22386 11 1.5 11H13.5C13.7761 11 14 11.2239 14 11.5C14 11.7761 13.7761 12 13.5 12H1.5C1.22386 12 1 11.7761 1 11.5Z"
                  fill="currentColor"
                  fillRule="evenodd"
                  clipRule="evenodd"
                />
              </svg>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>
        <span className="text-base font-light tracking-tight">Propiedades</span>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-sidebar-border">
        <SidebarContent />
      </aside>
    </>
  )
}
