import { apiRequest } from "./client"

export interface Customer {
  id: string
  name: string
  companyName: string
  gst?: string
  pan?: string
  phone: string
  email: string
  address?: string
  city?: string
  state?: string
  pincode?: string
  source: string
  status: "Active" | "Inactive" | "Lead" | "Converted"
  priority?: "High" | "Medium" | "Low"
  assignedTo?: string
  industry?: string
  requirement?: string
  createdAt?: string
  updatedAt?: string
}

export interface Contact {
  id: string
  customerId: string
  name: string
  phone: string
  email: string
  designation?: string
  department?: string
  alternatePhone?: string
  isPrimary: boolean
  type?: "Primary" | "Secondary" | "Decision Maker" | "Billing"
  createdAt?: string
}

export const getCustomers = async (): Promise<Customer[]> => {
  // Use mock/sample data in frontend until backend endpoints are available.
  // Set NEXT_PUBLIC_USE_MOCKS=false to attempt real API calls instead.
  const useMocks = process?.env?.NEXT_PUBLIC_USE_MOCKS !== "false"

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

  if (useMocks) {
    return sampleCustomers
  }

  try {
    const response = await apiRequest("/customers")
    return Array.isArray(response) ? response : []
  } catch (error) {
    // Fail silently and return empty list when backend is not available.
    return []
  }
}

export const getCustomerById = async (id: string): Promise<Customer | null> => {
  try {
    const response = await apiRequest(`/customers/${id}`)
    return response || null
  } catch (error) {
    console.error(`Failed to fetch customer ${id}:`, error)
    return null
  }
}

export const createCustomer = async (data: Omit<Customer, "id" | "createdAt" | "updatedAt">): Promise<Customer | null> => {
  try {
    const response = await apiRequest("/customers", {
      method: "POST",
      body: JSON.stringify(data),
    })
    return response || null
  } catch (error) {
    console.error("Failed to create customer:", error)
    return null
  }
}

export const updateCustomer = async (id: string, data: Partial<Customer>): Promise<Customer | null> => {
  try {
    const response = await apiRequest(`/customers/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
    return response || null
  } catch (error) {
    console.error(`Failed to update customer ${id}:`, error)
    return null
  }
}

export const deleteCustomer = async (id: string): Promise<Customer | null> => {
  try {
    const response = await apiRequest(`/customers/${id}`, {
      method: "DELETE",
    })
    return response || null
  } catch (error) {
    console.error(`Failed to delete customer ${id}:`, error)
    return null
  }
}

export const getCustomerContacts = async (customerId: string): Promise<Contact[]> => {
  try {
    const response = await apiRequest(`/customers/${customerId}/contacts`)
    return Array.isArray(response) ? response : []
  } catch (error) {
    console.error(`Failed to fetch contacts for customer ${customerId}:`, error)
    return []
  }
}

export const createContact = async (customerId: string, data: Omit<Contact, "id" | "customerId" | "createdAt">): Promise<Contact | null> => {
  try {
    const response = await apiRequest(`/customers/${customerId}/contacts`, {
      method: "POST",
      body: JSON.stringify(data),
    })
    return response || null
  } catch (error) {
    console.error("Failed to create contact:", error)
    return null
  }
}

export const updateContact = async (customerId: string, contactId: string, data: Partial<Contact>): Promise<Contact | null> => {
  try {
    const response = await apiRequest(`/customers/${customerId}/contacts/${contactId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
    return response || null
  } catch (error) {
    console.error(`Failed to update contact ${contactId}:`, error)
    return null
  }
}

export const deleteContact = async (customerId: string, contactId: string): Promise<Contact | null> => {
  try {
    const response = await apiRequest(`/customers/${customerId}/contacts/${contactId}`, {
      method: "DELETE",
    })
    return response || null
  } catch (error) {
    console.error(`Failed to delete contact ${contactId}:`, error)
    return null
  }
}
