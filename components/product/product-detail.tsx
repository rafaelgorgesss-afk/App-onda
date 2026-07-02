"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Heart, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatPrice, type Product } from "@/lib/products"
import { useCart } from "@/components/cart/cart-context"

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter()
  const { addItem, favorites, toggleFavorite } = useCart()
  const isFav = favorites.includes(product.id)
  const isQuote = product.type === "quote"

  const [activeImg, setActiveImg] = useState(0)
  const [color, setColor] = useState(product.colors[0]?.name ?? "")
  const [size, setSize] = useState<string | null>(null)
  const [added, setAdded] = useState(false)

  const onSale = product.salePrice != null

  function handleAdd() {
    if (!size) return
    addItem({
      id: product.id,
      name: product.name,
      image: product.image,
      price: onSale ? product.salePrice! : product.price,
      type: product.type,
      color,
      size,
    })
    setAdded(true)
    setTimeout(() => router.push("/carrinho"), 600)
  }

  return (
    <div>
      {/* Galeria */}
      <div className="relative aspect-[4/5] w-full bg-secondary">
        <Image
          src={product.gallery[activeImg] || product.image}
          alt={product.name}
          fill
          priority
          sizes="480px"
          className="object-cover"
        />
        <button
          onClick={() => toggleFavorite(product.id)}
          aria-label="Favoritar"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-background/80 backdrop-blur"
        >
          <Heart
            className={cn("h-5 w-5", isFav && "fill-foreground")}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {product.gallery.length > 1 && (
        <div className="flex gap-2 overflow-x-auto p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {product.gallery.map((img, i) => (
            <button
              key={img}
              onClick={() => setActiveImg(i)}
              className={cn(
                "relative h-20 w-16 shrink-0 overflow-hidden border bg-secondary",
                activeImg === i ? "border-foreground" : "border-transparent",
              )}
            >
              <Image src={img} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Info */}
      <div className="px-5 pb-8">
        <p className="mt-2 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
          {product.category}
        </p>
        <h1 className="mt-1 font-heading text-3xl leading-tight">
          {product.name}
        </h1>

        <div className="mt-2 flex items-baseline gap-3">
          {isQuote ? (
            <span className="text-lg font-medium">Sob orçamento</span>
          ) : onSale ? (
            <>
              <span className="text-xl font-medium text-sale">
                {formatPrice(product.salePrice!)}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
            </>
          ) : (
            <span className="text-xl font-medium">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        {/* Cores */}
        <div className="mt-7">
          <p className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
            Cor — {color}
          </p>
          <div className="flex gap-2">
            {product.colors.map((c) => (
              <button
                key={c.name}
                onClick={() => setColor(c.name)}
                aria-label={c.name}
                className={cn(
                  "h-9 w-9 rounded-full border-2 transition-all",
                  color === c.name
                    ? "border-foreground"
                    : "border-border",
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        {/* Tamanhos */}
        <div className="mt-6">
          <p className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
            Tamanho
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={cn(
                  "min-w-11 border px-3 py-2.5 text-xs uppercase tracking-wider transition-colors",
                  size === s
                    ? "border-foreground bg-foreground text-background"
                    : "border-border hover:border-foreground",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Tecido */}
        <div className="mt-6 border-t border-border pt-4">
          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
            Tecido & acabamento
          </p>
          <p className="mt-1 text-sm">{product.fabric}</p>
        </div>

        {/* CTA */}
        <button
          onClick={handleAdd}
          disabled={!size}
          className={cn(
            "mt-7 flex w-full items-center justify-center gap-2 py-4 text-[0.75rem] uppercase tracking-[0.2em] transition-opacity",
            size
              ? "bg-foreground text-background hover:opacity-90"
              : "cursor-not-allowed bg-muted text-muted-foreground",
          )}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" /> Adicionado
            </>
          ) : !size ? (
            "Selecione um tamanho"
          ) : isQuote ? (
            "Solicitar orçamento"
          ) : (
            "Comprar"
          )}
        </button>
      </div>
    </div>
  )
}
