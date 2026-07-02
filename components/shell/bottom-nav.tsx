"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Shirt, Images, ShoppingBag, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { useCart } from "@/components/cart/cart-context"

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/colecao", label: "Coleção", icon: Shirt },
  { href: "/lookbook", label: "Lookbook", icon: Images },
  { href: "/carrinho", label: "Carrinho", icon: ShoppingBag },
  { href: "/perfil", label: "Perfil", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()
  const { count } = useCart()

  return (
    <nav className="sticky bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur">
      <ul className="flex items-stretch justify-between px-2">
        {items.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href)
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={cn(
                  "relative flex flex-col items-center gap-1 py-2.5 text-[0.6rem] uppercase tracking-wider transition-colors",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <span className="relative">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                  {href === "/carrinho" && count > 0 && (
                    <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[0.55rem] font-medium text-background">
                      {count}
                    </span>
                  )}
                </span>
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
