"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { IconPlus, IconSearch } from "@tabler/icons-react"
import { CommonButton, PageHeader } from "@/components/common"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getOpportunities, type Opportunity } from "@/lib/api/opportunity"
import { getSessionUserFromToken } from "@/lib/session"
import Link from "next/link"

const sample: Opportunity[] = []

const getStageColor = (stage: string) => {
  switch (stage) {
    case "Qualification":
    case "Proposal":
      return "default"
    case "Negotiation":
      return "secondary"
    default:
      return "secondary"
  }
}

export default function OpportunitiesPage() {
  const [items, setItems] = useState<Opportunity[]>(sample)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const role = useMemo(() => getSessionUserFromToken()?.role, [])
  const canManageCrud = role === "SUPER_ADMIN" || role === "ADMIN"

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await getOpportunities()
      if (Array.isArray(res)) setItems(res)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const filtered = useMemo(() => {
    return items.filter((i) => {
      return (
        i.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (i.customerName || "").toLowerCase().includes(searchTerm.toLowerCase())
      )
    })
  }, [items, searchTerm])

  return (
    <div className="p-6 space-y-6">
      <PageHeader title="Opportunities" description="Manage potential deals and pipelines" />

      <div className="space-y-3 rounded-xl border bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex flex-1 gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-input bg-background px-3">
              <IconSearch className="size-4 text-muted-foreground" />
              <input type="text" placeholder="Search opportunity..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="flex h-9 flex-1 bg-transparent outline-none placeholder:text-muted-foreground" />
            </div>
          </div>
          {canManageCrud && (
            <Link href="/dashboard/opportunities/add">
              <CommonButton className="gap-2 whitespace-nowrap"><IconPlus className="size-4"/>Add Opportunity</CommonButton>
            </Link>
          )}
        </div>
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>All Opportunities</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          {loading ? (
            <p className="px-4 py-8 text-sm text-muted-foreground">Loading...</p>
          ) : (
            <Table>
              <TableHeader className="[&_tr]:bg-muted/50 [&_tr]:border-border">
                <TableRow>
                  <TableHead className="px-6 font-semibold">Title</TableHead>
                  <TableHead className="font-semibold">Customer</TableHead>
                  <TableHead className="font-semibold">Value</TableHead>
                  <TableHead className="font-semibold">Stage</TableHead>
                  <TableHead className="font-semibold">Owner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length > 0 ? (
                  filtered.map((o) => (
                    <TableRow key={o.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="px-6 font-medium"><Link href={`/dashboard/opportunities/${o.id}`} className="text-primary hover:underline">{o.title}</Link></TableCell>
                      <TableCell>{o.customerName}</TableCell>
                      <TableCell>{o.value}</TableCell>
                      <TableCell>{o.stage}</TableCell>
                      <TableCell>{o.owner}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">No opportunities found.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
