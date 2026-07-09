import { ProductCard } from "@/components/product/product-card"
import { SiteFooter } from "@/components/shell/site-footer"
import { products } from "@/lib/products"

export default function PromocoesPage() {
  const onSale = products.filter((p) => p.salePrice != null)

  return (
    <div className="pb-14">
      <div className="bg-sale px-5 py-10 text-sale-foreground">
        <p className="text-[0.65rem] uppercase tracking-[0.4em] opacity-80">
          Ofertas
        </p>
        <h1 className="mt-2 font-heading text-4xl leading-none">Promoções</h1>
        <p className="mt-2 text-sm opacity-80">
          Peças selecionadas com preços especiais por tempo limitado.
        </p>
      </div>

      {onSale.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 px-4">
          {onSale.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="px-4 py-16 text-center text-sm text-muted-foreground">
          Nenhuma promoção ativa no momento.
        </p>
      )}

      <div className="mt-14">
        <SiteFooter />
      </div>
    </div>
  )
}
