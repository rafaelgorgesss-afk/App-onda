"use client"

import { useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ProductCard } from "@/components/product/product-card"
import { products } from "@/lib/products"
import { cn } from "@/lib/utils"

const filters = ["Todos", "Masculino", "Feminino", "Acessórios", "Uniformes"]

export function CollectionView() {
  const searchParams = useSearchParams()
  const initial = searchParams.get("cat") ?? "Todos"
  const [active, setActive] = useState(
    filters.includes(initial) ? initial : "Todos",
  )

  const list = useMemo(
    () =>
      active === "Todos"
        ? products
        : products.filter((p) => p.category === active),
    [active],
  )

  return (
    <div className="pb-14">
      <div className="px-4 pt-8">
        <p className="text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground">
          Verão 25
        </p>
        <h1 className="mt-2 font-heading text-4xl leading-none">Coleção</h1>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={cn(
              "whitespace-nowrap border px-4 py-2 text-[0.65rem] uppercase tracking-widest transition-colors",
              active === f
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted-foreground hover:border-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 px-4">
        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {list.length === 0 && (
        <p className="px-4 py-16 text-center text-sm text-muted-foreground">
          Nenhum produto nesta categoria.
        </p>
      )}
    </div>
  )
}
