import { addTurf, getAllTurfs, getTurfDetails, getTurfSlots, updateTurf } from "@/api"
import { IQueryParams } from "@/types/interface"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

export function useAddTurf() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: addTurf,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["all-turfs"] })
        }

    })
}



export function useGetAllTurf(params: IQueryParams = {}) {
    return useQuery({
        queryKey: ["all-turfs", params],
        queryFn: () => getAllTurfs(params)
    })
}


export function useGetTurfDetails(id: string, enabled = true) {
    return useQuery({
        queryKey: ["turf-details", id],
        queryFn: () => getTurfDetails(id),
        enabled: enabled && Boolean(id),
    })
}

export function useGetTurfSlots(id: string, date: string) {
  return useQuery({
    queryKey: ["turf-slots", id, date],
    queryFn: () => getTurfSlots(id, date),
    enabled: !!id && !!date,
    staleTime: 0,
    gcTime: 0,
  });
}