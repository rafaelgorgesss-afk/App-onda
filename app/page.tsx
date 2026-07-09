import { Hero } from "@/components/home/hero"
import { CategoryGrid } from "@/components/home/category-grid"
import { LookbookPreview } from "@/components/home/lookbook-preview"
import { PromoBanner, UniformsBanner } from "@/components/home/banners"
import { AboutSection } from "@/components/home/about-section"
import { ProductRail } from "@/components/product/product-rail"
import { SectionHeading } from "@/components/ui/section-heading"
import { SiteFooter } from "@/components/shell/site-footer"
import { products } from "@/lib/products"

export default function HomePage() {
  const novidades = products.filter((p) => p.isNew)
  const maisVendidos = products.filter((p) => p.isBestSeller)

  return (
    <div className="flex flex-col gap-14 pb-14">
      <Hero />

      <section className="flex flex-col gap-4">
        <SectionHeading
          eyebrow="Navegue"
          title="Categorias"
          href="/colecao"
        />
        <CategoryGrid />
      </section>

      <LookbookPreview />

      <PromoBanner />

      <UniformsBanner />

      <section className="flex flex-col gap-4">
        <SectionHeading eyebrow="Novidades" title="Lançamentos" href="/colecao" />
        <ProductRail products={novidades} />
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading
          eyebrow="Favoritos"
          title="Mais Vendidos"
          href="/colecao"
        />
        <ProductRail products={maisVendidos} />
      </section>

      <AboutSection />

      <SiteFooter />
    </div>
  )
}
