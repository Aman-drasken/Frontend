"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/common"
import { getLeadById, type Lead } from "@/lib/api/lead"
import { useParams } from "next/navigation"

export default function LeadDetailPage() {
  const params = useParams()
  const id = (params as any)?.id
  const [lead, setLead] = useState<Lead | null>(null)

  useEffect(() => {
    if (!id) return
    getLeadById(id).then((l) => setLead(l))
  }, [id])

  return (
    <div className="p-6 space-y-6">
      <PageHeader title={`Lead ${lead?.name ?? ""}`} description="Lead details" />
      <div className="rounded-xl border bg-white p-6 shadow-sm">{lead ? JSON.stringify(lead) : "Loading..."}</div>
    </div>
  )
}
