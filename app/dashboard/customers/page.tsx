"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { IconPlus, IconSearch } from "@tabler/icons-react"
import { CommonButton, CommonInput, PageHeader } from "@/components/common"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { getCustomers, type Customer } from "@/lib/api/customer"
import { getSessionUserFromToken } from "@/lib/session"
import Link from "next/link"

const sampleCustomers: Customer[] = [
  {
    id: "1",
    name: "Amit Sharma",
    companyName: "ABC Pvt Ltd",
    phone: "+91 98765 43210",
    email: "amit@example.com",
    source: "Enquiry",
    status: "Active",
    priority: "High",
    assignedTo: "Ravi Kumar",
  },
  {
    id: "2",
    name: "Neha Verma",
    companyName: "XYZ Ltd",
    phone: "+91 91234 56780",
    email: "neha@example.com",
    source: "Referral",
    status: "Active",
    priority: "Medium",
    assignedTo: "Neha Singh",
  },
  {
    id: "3",
    name: "Rahul Mehta",
    companyName: "PQR Corp",
    phone: "+91 99887 76655",
    email: "rahul@example.com",
    source: "Website",
    status: "Lead",
    priority: "Low",
    assignedTo: "Ravi Kumar",
  },
  {
    id: "4",
    name: "Priya Singh",
    companyName: "LMN Group",
    phone: "+91 90123 45678",
    email: "priya@example.com",
    source: "Call",
    status: "Converted",
    priority: "High",
    assignedTo: "Neha Singh",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "Hot":
    case "Active":
      return "default"
    case "Warm":
    case "Lead":
      return "secondary"
    case "Cold":
    case "Inactive":
      return "outline"
    case "Converted":
      return "default"
    default:
      return "secondary"
  }
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(sampleCustomers)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("All")
  const [filterSource, setFilterSource] = useState("All")

  const role = useMemo(() => getSessionUserFromToken()?.role, [])
  const canManageCrud = role === "SUPER_ADMIN" || role === "ADMIN"

  const loadCustomers = useCallback(async () => {
    setLoading(true)
    try {
      const res = await getCustomers()
      if (Array.isArray(res) && res.length > 0) {
        setCustomers(res)
      }
    } catch (error: unknown) {
      console.error("Failed to load customers:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadCustomers()
  }, [loadCustomers])

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.companyName.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus =
        filterStatus === "All" || customer.status === filterStatus

      const matchesSource = filterSource === "All" || customer.source === filterSource

      return matchesSearch && matchesStatus && matchesSource
    })
  }, [customers, searchTerm, filterStatus, filterSource])

  const stats = useMemo(() => {
    return {
      total: customers.length,
      active: customers.filter((c) => c.status === "Active").length,
      pendingFollowups: customers.filter(
        (c) => c.status === "Lead" || c.status === "Active"
      ).length,
      converted: customers.filter((c) => c.status === "Converted").length,
    }
  }, [customers])

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Customer & Contact Management"
        description="Manage all your customers and contacts in one place"
      />

      {/* Search and Filter Bar */}
      <div className="space-y-3 rounded-xl border bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex flex-1 gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-input bg-background px-3">
              <IconSearch className="size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search customer..."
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
            <option value="Active">Active</option>
            <option value="Lead">Lead</option>
            <option value="Converted">Converted</option>
            <option value="Inactive">Inactive</option>
          </select>
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm"
          >
            <option value="All">All Source</option>
            <option value="Enquiry">Enquiry</option>
            <option value="Referral">Referral</option>
            <option value="Website">Website</option>
            <option value="Call">Call</option>
          </select>
          {canManageCrud && (
            <Link href="/dashboard/customers/add">
              <CommonButton className="gap-2 whitespace-nowrap">
                <IconPlus className="size-4" />
                Add Customer
              </CommonButton>
            </Link>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription>Total Customers</CardDescription>
            <CardTitle className="text-2xl font-semibold">
              {stats.total}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Active Customers</CardDescription>
            <CardTitle className="text-2xl font-semibold">
              {stats.active}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Pending Follow-ups</CardDescription>
            <CardTitle className="text-2xl font-semibold">
              {stats.pendingFollowups}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Converted Customers</CardDescription>
            <CardTitle className="text-2xl font-semibold">
              {stats.converted}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Customer Table */}
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>All Customers</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          {loading ? (
            <p className="px-4 py-8 text-sm text-muted-foreground">
              Loading customers...
            </p>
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
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <TableRow
                      key={customer.id}
                      className="cursor-pointer hover:bg-muted/50"
                    >
                      <TableCell className="px-6 font-medium">
                        <Link
                          href={`/dashboard/customers/${customer.id}`}
                          className="text-primary hover:underline"
                        >
                          {customer.name}
                        </Link>
                      </TableCell>
                      <TableCell>{customer.companyName}</TableCell>
                      <TableCell>{customer.phone}</TableCell>
                      <TableCell className="text-sm">{customer.email}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(customer.status) as any}>
                          {customer.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {customer.assignedTo}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="h-24 text-center text-muted-foreground"
                    >
                      No customers found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
        <CardFooter className="text-sm text-muted-foreground">
          {filteredCustomers.length} customer(s) total
        </CardFooter>
      </Card>
    </div>
  )
}
