import { apiRequest } from "./client"

export type Lead = {
  id: string
  name: string
  company?: string
  phone?: string
  email?: string
  source?: string
  status?: string
  assignedTo?: string
}

const sampleLeads: Lead[] = [
  { id: "l1", name: "Rahul Kumar", company: "ABC Pvt Ltd", phone: "+91 98765 11111", email: "rahul.k@example.com", source: "Website", status: "New", assignedTo: "Ravi Kumar" },
  { id: "l2", name: "Sana Gupta", company: "XYZ Ltd", phone: "+91 91234 22222", email: "sana.g@example.com", source: "Referral", status: "Contacted", assignedTo: "Neha Singh" },
]

export const getLeads = async (): Promise<Lead[]> => {
  try {
    const res = await apiRequest("/lead", { method: "GET" })
    return Array.isArray(res) ? res : sampleLeads
  } catch (e) {
    return sampleLeads
  }
}

export const getLeadById = async (id: string): Promise<Lead | null> => {
  try {
    const res = await apiRequest(`/lead/${id}`, { method: "GET" })
    return res || null
  } catch (e) {
    return sampleLeads.find((l) => l.id === id) || null
  }
}

export const createLead = async (payload: Partial<Lead>) => {
  return apiRequest("/lead", { method: "POST", body: JSON.stringify(payload) })
}

export const updateLead = async (id: string, payload: Partial<Lead>) => {
  return apiRequest(`/lead/${id}`, { method: "PUT", body: JSON.stringify(payload) })
}

export const deleteLead = async (id: string) => {
  return apiRequest(`/lead/${id}`, { method: "DELETE" })
}
