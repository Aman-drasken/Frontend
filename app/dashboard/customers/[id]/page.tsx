"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { IconArrowLeft, IconPlus, IconTrash2, IconEdit3 } from "@tabler/icons-react"
import { CommonButton } from "@/components/common"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getCustomerById, getCustomerContacts, type Customer, type Contact } from "@/lib/api/customer"

const sampleContactData: Contact[] = [
  {
    id: "1",
    customerId: "1",
    name: "Amit Sharma",
    phone: "+91 98765 43210",
    email: "amit@example.com",
    designation: "Director",
    isPrimary: true,
    type: "Primary",
  },
  {
    id: "2",
    customerId: "1",
    name: "Prakash Sharma",
    phone: "+91 98765 43211",
    email: "prakash@example.com",
    designation: "Manager",
    isPrimary: false,
    type: "Secondary",
  },
]

const sampleActivityData = [
  {
    date: "3 May",
    time: "2:30 PM",
    type: "Call",
    notes: "Called for clarification",
  },
  {
    date: "2 May",
    time: "10:00 AM",
    type: "Email",
    notes: "Sent proposal for review",
  },
]

export default function CustomerDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [contacts, setContacts] = useState<Contact[]>(sampleContactData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCustomer = async () => {
      setLoading(true)
      try {
        const res = await getCustomerById(params.id)
        if (res) {
          setCustomer(res)
          const contactsRes = await getCustomerContacts(params.id)
          if (Array.isArray(contactsRes) && contactsRes.length > 0) {
            setContacts(contactsRes)
          }
        }
      } catch (error) {
        console.error("Failed to load customer:", error)
      } finally {
        setLoading(false)
      }
    }

    loadCustomer()
  }, [params.id])

  if (loading) {
    return (
      <div className="p-6 text-center">
        <p className="text-muted-foreground">Loading customer details...</p>
      </div>
    )
  }

  if (!customer) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Customer not found.</p>
        <Link href="/dashboard/customers">
          <CommonButton className="mt-4">Back to Customers</CommonButton>
        </Link>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <Link href="/dashboard/customers" className="flex items-center gap-2">
          <IconArrowLeft className="size-5" />
          <h1 className="text-3xl font-bold">{customer.name}</h1>
        </Link>
        <div className="flex gap-2">
          <Link href={`/dashboard/customers/${customer.id}/edit`}>
            <CommonButton variant="outline" size="sm" className="gap-2">
              <IconEdit3 className="size-4" />
              Edit
            </CommonButton>
          </Link>
          <CommonButton variant="destructive" size="sm" className="gap-2">
            <IconTrash2 className="size-4" />
            Delete
          </CommonButton>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Customer Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Details Card */}
          <Card>
            <CardHeader>
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Company
                  </p>
                  <p className="font-medium">{customer.companyName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Source
                  </p>
                  <p className="font-medium">{customer.source}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Status
                  </p>
                  <Badge variant="secondary">{customer.status}</Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Priority
                  </p>
                  <p className="font-medium">{customer.priority}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Email
                  </p>
                  <p className="font-medium text-sm">{customer.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Phone
                  </p>
                  <p className="font-medium">{customer.phone}</p>
                </div>
                {customer.address && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Address
                    </p>
                    <p className="font-medium text-sm">{customer.address}</p>
                  </div>
                )}
                {customer.gst && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      GST
                    </p>
                    <p className="font-medium text-sm">{customer.gst}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Activity / Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Activity & Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {sampleActivityData.map((activity, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="min-w-fit">
                    <p className="text-sm font-medium text-muted-foreground">
                      {activity.date}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2">
                      {activity.type}
                    </Badge>
                    <p className="text-sm">{activity.notes}</p>
                  </div>
                </div>
              ))}
              <CommonButton className="w-full gap-2" variant="outline">
                <IconPlus className="size-4" />
                Add Note
              </CommonButton>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Contacts & Follow-up */}
        <div className="space-y-6">
          {/* Contacts Card */}
          <Card>
            <CardHeader>
              <CardTitle>Contacts</CardTitle>
              <CardDescription>
                {contacts.length} contact(s)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="border rounded-lg p-3 space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-sm">{contact.name}</p>
                      {contact.designation && (
                        <p className="text-xs text-muted-foreground">
                          {contact.designation}
                        </p>
                      )}
                    </div>
                    {contact.isPrimary && (
                      <Badge variant="default" className="text-xs">
                        Primary
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground break-all">
                    {contact.email}
                  </p>
                  <p className="text-xs text-muted-foreground">{contact.phone}</p>
                </div>
              ))}
              <CommonButton className="w-full gap-2" variant="outline" size="sm">
                <IconPlus className="size-4" />
                Add Contact
              </CommonButton>
            </CardContent>
          </Card>

          {/* Follow-up Card */}
          <Card>
            <CardHeader>
              <CardTitle>Follow-up</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Next Follow-up
                </p>
                <p className="font-semibold">10 May, 2026</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Task
                </p>
                <Badge variant="secondary">Send Proposal</Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Status
                </p>
                <Badge variant="outline">Pending</Badge>
              </div>
              <CommonButton className="w-full gap-2" variant="outline" size="sm">
                <IconPlus className="size-4" />
                Create Task
              </CommonButton>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
