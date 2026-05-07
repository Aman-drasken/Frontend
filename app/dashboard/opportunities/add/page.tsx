"use client"

import Link from "next/link"
import { PageHeader } from "@/components/common"

export default function AddOpportunityPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader title="Add Opportunity" description="Create new opportunity" />
      <div className="rounded-xl border bg-white p-6 shadow-sm">Form placeholder for Add Opportunity</div>
      <Link href="/dashboard/opportunities">Back to opportunities</Link>
    </div>
  )
}
