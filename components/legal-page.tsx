"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

export function LegalPage({
  title,
  updatedAt,
  children,
}: {
  title: string
  updatedAt: string
  children: React.ReactNode
}) {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-black px-5 py-8 pb-16 text-white">
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm font-bold text-zinc-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour
      </button>

      <h1
        className="mb-1 inline-block bg-clip-text text-2xl font-extrabold uppercase tracking-wide text-transparent"
        style={{ backgroundImage: "linear-gradient(to right, #c084fc, #dc2626 80%)" }}
      >
        {title}
      </h1>

      <p className="mb-6 text-xs text-zinc-500">Dernière mise à jour : {updatedAt}</p>

      <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-zinc-300 [&_a]:text-purple-300 [&_a]:underline [&_h2]:mt-7 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-white [&_li]:ml-4 [&_li]:list-disc [&_strong]:text-white [&_ul]:space-y-1">
        {children}
      </div>
    </div>
  )
}

export function Todo({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-bold text-amber-300">
      [À COMPLÉTER : {children}]
    </span>
  )
}
