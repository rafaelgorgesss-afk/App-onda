import { notFound } from "next/navigation"
import { ProductDetail } from "@/components/product/product-detail"
import { ProductCard } from "@/components/product/product-card"
import { SectionHeading } from "@/components/ui/section-heading"
import { getProduct, products } from "@/lib/products"

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = getProduct(id)
  if (!product) notFound()

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4)
  const fallback = products.filter((p) => p.id !== product.id).slice(0, 4)
  const relatedList = related.length ? related : fallback

  return (
    <div className="pb-16">
      <ProductDetail product={product} />

      <section className="mt-6 flex flex-col gap-4">
        <SectionHeading eyebrow="Combine" title="Você também vai gostar" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 px-4">
          {relatedList.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
