"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatPrice, type Product } from "@/lib/products"
import { useCart } from "@/components/cart/cart-context"

export function ProductCard({ product }: { product: Product }) {
  const { favorites, toggleFavorite } = useCart()
  const isFav = favorites.includes(product.id)
  const onSale = product.salePrice != null

  return (
    <Link href={`/produto/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(max-width: 480px) 50vw, 240px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.type === "quote" && (
          <span className="absolute left-2 top-2 bg-foreground px-2 py-1 text-[0.55rem] uppercase tracking-widest text-background">
            Sob orçamento
          </span>
        )}
        {onSale && (
          <span className="absolute left-2 top-2 bg-sale px-2 py-1 text-[0.55rem] uppercase tracking-widest text-sale-foreground">
            Promo
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault()
            toggleFavorite(product.id)
          }}
          aria-label={isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center bg-background/80 backdrop-blur transition-colors"
        >
          <Heart
            className={cn(
              "h-4 w-4",
              isFav ? "fill-foreground text-foreground" : "text-foreground",
            )}
            strokeWidth={1.5}
          />
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-medium leading-tight">{product.name}</h3>
          <p className="mt-0.5 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
            {product.category}
          </p>
        </div>
        <div className="text-right">
          {product.type === "quote" ? (
            <span className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">
              Orçamento
            </span>
          ) : onSale ? (
            <div className="flex flex-col items-end">
              <span className="text-sm font-medium text-sale">
                {formatPrice(product.salePrice!)}
              </span>
              <span className="text-[0.65rem] text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
            </div>
          ) : (
            <span className="text-sm font-medium">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
