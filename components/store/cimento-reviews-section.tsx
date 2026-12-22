"use client"

import { useState } from "react"
import { Star, MessageSquare, ChevronDown } from "lucide-react"
import { waLink } from "@/lib/site-config"

type Review = {
  id: string
  customer_name: string
  rating: number
  comment: string
  created_at: string
  verified: boolean
}

function formatStars(rating: number) {
  const clamped = Math.min(5, Math.max(1, Math.round(rating)))
  const full = clamped
  const half = 0
  const empty = 5 - full
  return { full, half, empty }
}

function formatDateBR(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  })
}

export default function CimentoReviewsSection({
  reviews,
}: {
  reviews: Review[]
}) {
  const [sort, setSort] = useState<"recentes" | "nota">("recentes")
  const [showCount, setShowCount] = useState(6)

  const sorted = [...reviews].sort((a, b) => {
    if (sort === "nota") return b.rating - a.rating || new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  })

  const averageRating =
    reviews.length > 0
      ? Math.min(5, Math.max(1, reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length))
      : 0
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.min(5, Math.max(1, Math.round(r.rating))) === star).length,
  }))
  const maxCount = Math.max(1, ...distribution.map((d) => d.count))

  const visible = sorted.slice(0, showCount)
  const hasMore = showCount < sorted.length

  const headerStars = formatStars(averageRating)

  return (
    <section id="avaliacoes" className="py-12 sm:py-16 border-t border-[#E5E5E3] bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {reviews.length === 0 ? (
          <div className="text-center py-16">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5E5E3] bg-[#FAFAF9] text-[#6B7280] mx-auto mb-4">
              <Star className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-black tracking-tight text-[#111318] sm:text-3xl">
              Avalie sua compra
            </h2>
            <p className="mt-3 text-sm text-[#6B7280] max-w-md mx-auto">
              Ainda não há avaliações publicadas para cimento. Sua opinião ajuda outras obras a
              escolherem o produto certo.
            </p>
            <a
              href={waLink("Olá! Gostaria de deixar minha avaliação sobre a compra de cimento na Discibra.")}
              target="_blank"
              rel="noopener noreferrer"
              data-track="btn_whatsapp"
              data-button-name="btn_whatsapp"
              data-source="cimento_reviews_cta"
              className="btn-whatsapp-track mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-[#15803D] px-6 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
            >
              <MessageSquare className="h-4 w-4" />
              Falar pelo WhatsApp
            </a>
          </div>
        ) : (
          <>
            <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(headerStars.full)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-500" />
                  ))}
                  {headerStars.half && <Star className="h-5 w-5 fill-amber-500" />}
                  {[...Array(headerStars.empty)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-[#E5E5E3]" />
                  ))}
                </div>
                <span className="text-2xl font-black text-[#111318]">
                  {averageRating.toFixed(1)}
                </span>
              </div>
              <div className="text-sm text-[#6B7280]">
                {reviews.length} {reviews.length === 1 ? "avaliação" : "avaliações"} de clientes reais
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#111318] uppercase tracking-wider">
                <span className={`text-[#15803D]`}>Ordenar por:</span>
                <button
                  onClick={() => setSort("recentes")}
                  className={`px-2 py-1 rounded-[4px] text-xs font-bold transition-colors ${
                    sort === "recentes" ? "bg-[#15803D] text-white" : "text-[#6B7280] hover:text-[#111318]"
                  }`}
                >
                  Mais recentes
                </button>
                <button
                  onClick={() => setSort("nota")}
                  className={`px-2 py-1 rounded-[4px] text-xs font-bold transition-colors ${
                    sort === "nota" ? "bg-[#15803D] text-white" : "text-[#6B7280] hover:text-[#111318]"
                  }`}
                >
                  Maior nota
                </button>
              </div>
            </div>

            {/* Distribuição de notas */}
            <div className="mb-8 space-y-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#6B7280]">
                Distribuição de notas
              </p>
              <div className="space-y-1.5">
                {distribution.map((d) => {
                  const pct = Math.round((d.count / reviews.length) * 100)
                  return (
                    <div key={d.star} className="flex items-center gap-3">
                      <span className="w-8 shrink-0 text-xs font-bold text-[#111318]">
                        {d.star} ★
                      </span>
                      <div className="w-36 sm:w-48 h-1.5 bg-[#E5E5E3] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#15803D]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-4 text-right text-[10px] font-bold text-[#6B7280]">
                        {d.count}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Grid de avaliações */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((r) => {
                const stars = formatStars(r.rating)
                return (
                  <div
                    key={r.id}
                    className="rounded-[4px] border border-[#E5E5E3] bg-white p-5 sm:p-6 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {[...Array(stars.full)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-amber-500" />
                        ))}
                        {stars.half && <Star className="h-4 w-4 fill-amber-500" />}
                        {[...Array(stars.empty)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-[#E5E5E3]" />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">
                        {r.verified ? "Compra verificada" : "Avaliação de cliente"}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      "{r.comment}"
                    </p>
                    <div className="mt-auto pt-3 flex items-center gap-2">
                      <span className="text-xs font-bold text-[#111318]">
                        {r.customer_name}
                      </span>
                      <span className="text-[10px] text-[#6B7280]">
                        {formatDateBR(r.created_at)}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {hasMore && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setShowCount((c) => c + 6)}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#E5E5E3] bg-white px-6 py-2.5 text-xs font-bold text-[#111318] hover:bg-[#F47920] hover:text-white hover:border-[#F47920] transition-colors"
                >
                  Ver mais avaliações
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* CTA WhatsApp final */}
            <div className="mt-12 rounded-[4px] border border-[#E5E5E3] bg-[#FAFAF9] p-6 sm:p-8 text-center">
              <p className="text-sm font-bold text-[#111318] mb-3">
                Quer compartilhar sua experiência com o cimento da Discibra?
              </p>
              <a
                href={waLink("Olá! Gostaria de deixar minha avaliação sobre a compra de cimento na Discibra.")}
                target="_blank"
                rel="noopener noreferrer"
                data-track="btn_whatsapp"
                data-button-name="btn_whatsapp"
                data-source="cimento_reviews_footer_cta"
                className="btn-whatsapp-track inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-[#15803D] px-6 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageSquare className="h-4 w-4" />
                Avaliar pelo WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
