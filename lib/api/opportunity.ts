import { apiRequest } from "./client"

export type Opportunity = {
  id: string
  title: string
  customerName?: string
  value?: number
  stage?: string
  status?: string
  owner?: string
}

const sampleOpportunities: Opportunity[] = [
  { id: "o1", title: "Website Revamp", customerName: "ABC Pvt Ltd", value: 50000, stage: "Proposal", status: "Open", owner: "Ravi Kumar" },
  { id: "o2", title: "Digital Marketing", customerName: "XYZ Ltd", value: 30000, stage: "Qualification", status: "Open", owner: "Neha Singh" },
]

export const getOpportunities = async (): Promise<Opportunity[]> => {
  try {
    const res = await apiRequest("/opportunity", { method: "GET" })
    return Array.isArray(res) ? res : sampleOpportunities
  } catch (e) {
    return sampleOpportunities
  }
}

export const getOpportunityById = async (id: string): Promise<Opportunity | null> => {
  try {
    const res = await apiRequest(`/opportunity/${id}`, { method: "GET" })
    return res || null
  } catch (e) {
    return sampleOpportunities.find((o) => o.id === id) || null
  }
}

export const createOpportunity = async (payload: Partial<Opportunity>) => {
  return apiRequest("/opportunity", { method: "POST", body: JSON.stringify(payload) })
}

export const updateOpportunity = async (id: string, payload: Partial<Opportunity>) => {
  return apiRequest(`/opportunity/${id}`, { method: "PUT", body: JSON.stringify(payload) })
}

export const deleteOpportunity = async (id: string) => {
  return apiRequest(`/opportunity/${id}`, { method: "DELETE" })
}
