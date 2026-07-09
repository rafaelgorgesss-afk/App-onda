"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import { Menu, ShoppingBag } from "lucide-react"
import { Logo } from "./logo"
import { Splash } from "./splash"
import { BottomNav } from "./bottom-nav"
import { MenuDrawer } from "./menu-drawer"
import { useCart } from "@/components/cart/cart-context"

export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { count } = useCart()

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col bg-background shadow-[0_0_60px_rgba(0,0,0,0.12)]">
      <Splash />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-background/95 px-4 py-3.5 backdrop-blur">
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir menu"
          className="text-foreground"
        >
          <Menu className="h-6 w-6" strokeWidth={1.5} />
        </button>
        <Link href="/" aria-label="Planet Wave — início">
          <Logo size="sm" />
        </Link>
        <Link
          href="/carrinho"
          aria-label="Carrinho"
          className="relative text-foreground"
        >
          <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
          {count > 0 && (
            <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[0.55rem] font-medium text-background">
              {count}
            </span>
          )}
        </Link>
      </header>

      <main className="flex-1">{children}</main>

      <BottomNav />
    </div>
  )
}
