"use client"

import Link from "next/link"
import { PageHeader } from "@/components/common"

export default function AddLeadPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader title="Add Lead" description="Create a new lead record" />
      <div className="rounded-xl border bg-white p-6 shadow-sm">Form placeholder for Add Lead</div>
      <Link href="/dashboard/leads">Back to leads</Link>
    </div>
  )
}
