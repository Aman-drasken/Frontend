"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/common"
import { getOpportunityById, type Opportunity } from "@/lib/api/opportunity"
import { useParams } from "next/navigation"

export default function OpportunityDetailPage() {
  const params = useParams()
  const id = (params as any)?.id
  const [item, setItem] = useState<Opportunity | null>(null)

  useEffect(() => {
    if (!id) return
    getOpportunityById(id).then((o) => setItem(o))
  }, [id])

  return (
    <div className="p-6 space-y-6">
      <PageHeader title={`Opportunity ${item?.title ?? ""}`} description="Opportunity details" />
      <div className="rounded-xl border bg-white p-6 shadow-sm">{item ? JSON.stringify(item) : "Loading..."}</div>
    </div>
  )
}
