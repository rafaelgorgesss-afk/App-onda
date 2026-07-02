"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ShoppingBag, Check } from "lucide-react"
import { formatPrice } from "@/lib/products"
import { useCart } from "@/components/cart/cart-context"

export function CartView() {
  const { items, updateQuantity, removeItem, subtotal, clear } = useCart()
  const [done, setDone] = useState(false)

  const hasQuote = items.some((i) => i.type === "quote")
  const shipping = subtotal > 0 && subtotal < 400 ? 25 : 0
  const total = subtotal + shipping

  if (items.length === 0 && !done) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <ShoppingBag className="h-10 w-10 text-muted-foreground" strokeWidth={1} />
        <p className="font-heading text-2xl">Seu carrinho está vazio</p>
        <p className="text-sm text-muted-foreground">
          Explore a coleção e adicione suas peças favoritas.
        </p>
        <Link
          href="/colecao"
          className="mt-2 bg-foreground px-7 py-3 text-[0.7rem] uppercase tracking-[0.2em] text-background"
        >
          Ver coleção
        </Link>
      </div>
    )
  }

  if (done) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background">
          <Check className="h-7 w-7" />
        </div>
        <p className="font-heading text-2xl text-balance">
          Pedido enviado com sucesso
        </p>
        <p className="max-w-xs text-sm text-muted-foreground">
          Recebemos sua solicitação. Em breve nossa equipe entra em contato para
          confirmar os detalhes.
        </p>
        <Link
          href="/"
          className="mt-2 bg-foreground px-7 py-3 text-[0.7rem] uppercase tracking-[0.2em] text-background"
        >
          Voltar para a home
        </Link>
      </div>
    )
  }

  return (
    <div className="px-4 pb-16 pt-8">
      <h1 className="font-heading text-4xl leading-none">Carrinho</h1>

      <ul className="mt-8 divide-y divide-border">
        {items.map((item) => (
          <li key={`${item.id}-${item.color}-${item.size}`} className="flex gap-4 py-5">
            <div className="relative h-28 w-24 shrink-0 bg-secondary">
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-medium leading-tight">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    {item.color} · {item.size}
                  </p>
                </div>
                <button
                  onClick={() => removeItem(item.id, item.color, item.size)}
                  aria-label="Remover item"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center border border-border">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.color, item.size, item.quantity - 1)
                    }
                    aria-label="Diminuir"
                    className="flex h-8 w-8 items-center justify-center hover:bg-secondary"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm">{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.color, item.size, item.quantity + 1)
                    }
                    aria-label="Aumentar"
                    className="flex h-8 w-8 items-center justify-center hover:bg-secondary"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="text-sm font-medium">
                  {item.type === "quote"
                    ? "Orçamento"
                    : formatPrice(item.price * item.quantity)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 space-y-2 border-t border-border pt-6 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Frete</span>
          <span>{shipping === 0 ? "Grátis" : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between border-t border-border pt-3 text-base font-medium">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
        {hasQuote && (
          <p className="pt-2 text-xs text-muted-foreground">
            Itens sob orçamento não entram no total e serão cotados pela equipe.
          </p>
        )}
      </div>

      <button
        onClick={() => {
          clear()
          setDone(true)
        }}
        className="mt-6 w-full bg-foreground py-4 text-[0.75rem] uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-90"
      >
        {hasQuote ? "Finalizar pedido / orçamento" : "Finalizar compra"}
      </button>
      <Link
        href="/colecao"
        className="mt-3 block py-2 text-center text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground"
      >
        Continuar comprando
      </Link>
    </div>
  )
}
