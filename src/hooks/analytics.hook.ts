import { getDashboardStats } from "@/api";
import { useQuery } from "@tanstack/react-query";

export function useGetDashboardAnalytics() {
    return useQuery({
        queryKey: ["analytics"],
        queryFn: getDashboardStats,

    })
}