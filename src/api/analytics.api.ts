import apiClient from "@/lib/apiClient"

export const getDashboardStats = ()=>{
    return apiClient("/analytics/dashboard")
}