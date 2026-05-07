"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CommonButton, CommonInput, CommonTextarea, PageHeader } from "@/components/common"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createCustomer, type Customer } from "@/lib/api/customer"
import { getSessionUserFromToken } from "@/lib/session"
import Link from "next/link"

export default function AddCustomerPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const user = getSessionUserFromToken()

  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    gst: "",
    pan: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    source: "Enquiry",
    status: "Active",
    priority: "Medium",
    assignedTo: user?.id || "",
    industry: "",
    requirement: "",
  })

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      alert("Please fill in all required fields")
      return
    }

    setLoading(true)
    try {
      const res = await createCustomer(formData as Omit<Customer, "id" | "createdAt" | "updatedAt">)
      if (res?.id) {
        alert("Customer created successfully")
        router.push("/dashboard/customers")
      } else {
        alert("Failed to create customer")
      }
    } catch (error: unknown) {
      alert("Error creating customer")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader
          title="Add New Customer"
          description="Create a new customer record"
        />
        <Link href="/dashboard/customers">
          <CommonButton variant="outline">Back to Customers</CommonButton>
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Details */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Name *</label>
                <CommonInput
                  name="name"
                  placeholder="Customer name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Company Name</label>
                <CommonInput
                  name="companyName"
                  placeholder="Company name"
                  value={formData.companyName}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium">GST</label>
                <CommonInput
                  name="gst"
                  placeholder="GST number"
                  value={formData.gst}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium">PAN</label>
                <CommonInput
                  name="pan"
                  placeholder="PAN number"
                  value={formData.pan}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Phone *</label>
                <CommonInput
                  name="phone"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Email *</label>
                <CommonInput
                  name="email"
                  type="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Address Details */}
        <Card>
          <CardHeader>
            <CardTitle>Address Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Address</label>
              <CommonTextarea
                name="address"
                placeholder="Street address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="text-sm font-medium">City</label>
                <CommonInput
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium">State</label>
                <CommonInput
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Pincode</label>
                <CommonInput
                  name="pincode"
                  placeholder="Pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Business Details */}
        <Card>
          <CardHeader>
            <CardTitle>Business Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Source *</label>
                <select
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                  className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="Enquiry">Enquiry</option>
                  <option value="Referral">Referral</option>
                  <option value="Website">Website</option>
                  <option value="Call">Call</option>
                  <option value="Walk-in">Walk-in</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Lead">Lead</option>
                  <option value="Converted">Converted</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Priority</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Industry</label>
                <CommonInput
                  name="industry"
                  placeholder="Industry type"
                  value={formData.industry}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Requirement</label>
              <CommonTextarea
                name="requirement"
                placeholder="Customer requirement or notes"
                value={formData.requirement}
                onChange={handleChange}
              />
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-end">
          <Link href="/dashboard/customers">
            <CommonButton variant="outline">Cancel</CommonButton>
          </Link>
          <CommonButton type="submit" disabled={loading}>
            {loading ? "Creating..." : "Save Customer"}
          </CommonButton>
        </div>
      </form>
    </div>
  )
}
