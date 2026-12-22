"use client"

import { ShieldCheck, Truck, FileText, MessageSquare } from "lucide-react"
import Link from "next/link"

const guarantees = [
  {
    icon: ShieldCheck,
    title: "NF-e em toda carga/pedido",
    desc: "Documentação fiscal emitida e enviada antes da descarga, para conferência imediata no canteiro.",
  },
  {
    icon: Truck,
    title: "Procedência de fábrica",
    desc: "Lotes lacrados conforme ABNT NBR 16697, direto das usinas Votoran, Cauê, Montes Claros, CSN e Mauá.",
  },
  {
    icon: FileText,
    title: "Descarga acompanhada & protocolo",
    desc: "Posicionamento paletizado na obra e protocolo de entrega com suporte imediato em caso de avaria.",
  },
  {
    icon: MessageSquare,
    title: "Canal oficial protegido",
    desc: "Confirmação e atendimento direto pelo WhatsApp (16) 99644-7972.",
  },
]

export default function CimentoGuaranteesSection() {
  return (
    <section className="border-t border-[#E5E5E3] bg-[#FAFAF9] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-black tracking-tight text-[#111318] sm:text-3xl">
            Garantias & Segurança na Compra
          </h2>
          <p className="mt-3 text-sm text-[#6B7280]">
            Compra direta da distribuidora com rastreamento e suporte do primeiro ao último saco.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map((g) => (
            <div
              key={g.title}
              className="rounded-[4px] border border-[#E5E5E3] bg-white p-5 sm:p-6 flex flex-col gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#15803D]/10 text-[#15803D]">
                <g.icon className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-[#111318] text-sm sm:text-base leading-snug">
                {g.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4 text-center sm:justify-center">
          <Link
            href="/rastrear-pedido"
            className="inline-flex items-center gap-2 rounded-[4px] border border-[#E5E5E3] bg-white px-4 py-2.5 text-xs font-bold text-[#111318] hover:bg-[#F47920] hover:text-white hover:border-[#F47920] transition-colors"
          >
            Rastrear pedido
          </Link>
          <Link
            href="/politica-de-frete"
            className="inline-flex items-center gap-2 rounded-[4px] border border-[#E5E5E3] bg-white px-4 py-2.5 text-xs font-bold text-[#111318] hover:bg-[#F47920] hover:text-white hover:border-[#F47920] transition-colors"
          >
            Política de frete
          </Link>
          <Link
            href="/trocas-e-devolucoes"
            className="inline-flex items-center gap-2 rounded-[4px] border border-[#E5E5E3] bg-white px-4 py-2.5 text-xs font-bold text-[#111318] hover:bg-[#F47920] hover:text-white hover:border-[#F47920] transition-colors"
          >
            Trocas e devoluções
          </Link>
        </div>
      </div>
    </section>
  )
}
