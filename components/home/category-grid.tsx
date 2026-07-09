import Link from "next/link"
import Image from "next/image"
import { categories } from "@/lib/products"

export function CategoryGrid() {
  return (
    <section className="px-4">
      <div className="grid grid-cols-2 gap-2">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/colecao?cat=${encodeURIComponent(cat.label)}`}
            className="group relative aspect-[4/3] overflow-hidden bg-secondary"
          >
            <Image
              src={cat.image || "/placeholder.svg"}
              alt={cat.label}
              fill
              sizes="(max-width: 480px) 50vw, 240px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/25" />
            <span className="absolute bottom-3 left-3 text-sm font-medium uppercase tracking-widest text-white">
              {cat.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
