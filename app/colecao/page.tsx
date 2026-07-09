import { Suspense } from "react"
import { CollectionView } from "@/components/collection/collection-view"

export default function ColecaoPage() {
  return (
    <Suspense fallback={<div className="px-4 py-16 text-sm text-muted-foreground">Carregando…</div>}>
      <CollectionView />
    </Suspense>
  )
}
