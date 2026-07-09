import { ProductCard } from "./product-card"
import type { Product } from "@/lib/products"

export function ProductRail({ products }: { products: Product[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {products.map((product) => (
        <div key={product.id} className="w-[62%] shrink-0 sm:w-[45%]">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  )
}
