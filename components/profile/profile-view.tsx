"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Heart, Package, MapPin, LogOut } from "lucide-react"
import { products, formatPrice } from "@/lib/products"
import { useCart } from "@/components/cart/cart-context"
import { cn } from "@/lib/utils"

const orders = [
  { id: "PW-1042", date: "12 mai 2025", status: "Entregue", total: 438 },
  { id: "PW-0987", date: "28 abr 2025", status: "A caminho", total: 189 },
]

const tabs = ["Favoritos", "Pedidos", "Dados"] as const

export function ProfileView() {
  const { favorites, toggleFavorite } = useCart()
  const [tab, setTab] = useState<(typeof tabs)[number]>("Favoritos")

  const favProducts = products.filter((p) => favorites.includes(p.id))

  return (
    <div className="pb-16">
      <div className="flex items-center gap-4 border-b border-border px-5 py-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-foreground text-lg font-medium text-background">
          ML
        </div>
        <div>
          <h1 className="font-heading text-2xl leading-none">Maria Lima</h1>
          <p className="mt-1 text-sm text-muted-foreground">maria@planetwave.com</p>
        </div>
      </div>

      <div className="flex border-b border-border">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "flex-1 py-3 text-[0.7rem] uppercase tracking-widest transition-colors",
              tab === t
                ? "border-b-2 border-foreground text-foreground"
                : "text-muted-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Favoritos" && (
        <div className="px-4 py-6">
          {favProducts.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-14 text-center">
              <Heart className="h-8 w-8 text-muted-foreground" strokeWidth={1} />
              <p className="text-sm text-muted-foreground">
                Você ainda não favoritou nenhuma peça.
              </p>
              <Link
                href="/colecao"
                className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] underline underline-offset-4"
              >
                Explorar coleção
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {favProducts.map((p) => (
                <li key={p.id} className="flex items-center gap-4 py-4">
                  <Link
                    href={`/produto/${p.id}`}
                    className="relative h-20 w-16 shrink-0 bg-secondary"
                  >
                    <Image src={p.image} alt={p.name} fill sizes="64px" className="object-cover" />
                  </Link>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.type === "quote" ? "Sob orçamento" : formatPrice(p.price)}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleFavorite(p.id)}
                    aria-label="Remover dos favoritos"
                  >
                    <Heart className="h-5 w-5 fill-foreground" strokeWidth={1.5} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {tab === "Pedidos" && (
        <ul className="divide-y divide-border px-4">
          {orders.map((o) => (
            <li key={o.id} className="flex items-center gap-4 py-5">
              <div className="flex h-11 w-11 items-center justify-center bg-secondary">
                <Package className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Pedido {o.id}</p>
                <p className="text-xs text-muted-foreground">
                  {o.date} · {o.status}
                </p>
              </div>
              <span className="text-sm font-medium">{formatPrice(o.total)}</span>
            </li>
          ))}
        </ul>
      )}

      {tab === "Dados" && (
        <div className="px-4 py-4">
          <ul className="divide-y divide-border">
            {[
              { icon: MapPin, label: "Endereços", value: "Rua do Mar, 120 — Florianópolis" },
              { icon: Package, label: "Meus pedidos", value: `${orders.length} pedidos` },
              { icon: Heart, label: "Favoritos", value: `${favorites.length} itens` },
            ].map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-center gap-4 py-4">
                <Icon className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-xs text-muted-foreground">{value}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </li>
            ))}
          </ul>
          <button className="mt-6 flex w-full items-center justify-center gap-2 border border-border py-3.5 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>
      )}
    </div>
  )
}
