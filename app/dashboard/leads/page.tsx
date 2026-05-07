"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { IconPlus, IconSearch } from "@tabler/icons-react"
import { CommonButton, PageHeader } from "@/components/common"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getLeads, type Lead } from "@/lib/api/lead"
import { getSessionUserFromToken } from "@/lib/session"
import Link from "next/link"

const sampleLeads: Lead[] = []

const getStatusColor = (status: string) => {
  switch (status) {
    case "New":
    case "Contacted":
      return "default"
    case "Qualified":
      return "secondary"
    case "Lost":
      return "outline"
    default:
      return "secondary"
  }
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(sampleLeads)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("All")

  const role = useMemo(() => getSessionUserFromToken()?.role, [])
  const canManageCrud = role === "SUPER_ADMIN" || role === "ADMIN"

  const loadLeads = useCallback(async () => {
    setLoading(true)
    try {
      const res = await getLeads()
      if (Array.isArray(res)) setLeads(res)
    } catch (error) {
      console.error("Failed to load leads:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadLeads()
  }, [loadLeads])

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      const matchesSearch =
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (l.email || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (l.company || "").toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = filterStatus === "All" || l.status === filterStatus
      return matchesSearch && matchesStatus
    })
  }, [leads, searchTerm, filterStatus])

  return (
    <div className="p-6 space-y-6">
      <PageHeader title="Leads" description="Manage leads and their progress" />

      <div className="space-y-3 rounded-xl border bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex flex-1 gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-input bg-background px-3">
              <IconSearch className="size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search lead..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex h-9 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm"
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Lost">Lost</option>
          </select>
          {canManageCrud && (
            <Link href="/dashboard/leads/add">
              <CommonButton className="gap-2 whitespace-nowrap">
                <IconPlus className="size-4" />
                Add Lead
              </CommonButton>
            </Link>
          )}
        </div>
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>All Leads</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          {loading ? (
            <p className="px-4 py-8 text-sm text-muted-foreground">Loading leads...</p>
          ) : (
            <Table>
              <TableHeader className="[&_tr]:bg-muted/50 [&_tr]:border-border">
                <TableRow>
                  <TableHead className="px-6 font-semibold">Name</TableHead>
                  <TableHead className="font-semibold">Company</TableHead>
                  <TableHead className="font-semibold">Mobile No.</TableHead>
                  <TableHead className="font-semibold">Email</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Owner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length > 0 ? (
                  filtered.map((lead) => (
                    <TableRow key={lead.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="px-6 font-medium">
                        <Link href={`/dashboard/leads/${lead.id}`} className="text-primary hover:underline">
                          {lead.name}
                        </Link>
                      </TableCell>
                      <TableCell>{lead.company}</TableCell>
                      <TableCell>{lead.phone}</TableCell>
                      <TableCell className="text-sm">{lead.email}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(lead.status || "") as any}>{lead.status}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{lead.assignedTo}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                      No leads found.
                    </TableCell>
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
