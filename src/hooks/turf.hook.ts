import { addTurf, deleteTurf, getAllTurfs, getMyTurfs, getTurfDetails, getTurfSlots, updateTurf } from "@/api"
import type { IUpdateTurfPayload } from "@/types"
import { IQueryParams } from "@/types/interface"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

export function useAddTurf() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: addTurf,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["all-turfs"] })
            queryClient.invalidateQueries({ queryKey: ["my-turfs"] })
        }

    })
}

export function useDeleteTurf() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteTurf,
        onSuccess: async (_data, turfId) => {
            await queryClient.invalidateQueries({ queryKey: ["all-turfs"] })
            await queryClient.invalidateQueries({ queryKey: ["my-turfs"] })
            queryClient.removeQueries({ queryKey: ["turf-details", turfId] })
            queryClient.removeQueries({ queryKey: ["turf-slots", turfId] })
        },
    })
}

type UpdateTurfVariables = {
    id: string;
    payload: IUpdateTurfPayload;
}

export function useUpdateTurf() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, payload }: UpdateTurfVariables) =>
            updateTurf(payload, id),
        onSuccess: async (_result, { id }) => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ["all-turfs"] }),
                queryClient.invalidateQueries({ queryKey: ["my-turfs"] }),
                queryClient.invalidateQueries({
                    queryKey: ["turf-details", id],
                }),
            ])
        },
    })
}



export function useGetAllTurf(params: IQueryParams = {}) {
    return useQuery({
        queryKey: ["all-turfs", params],
        queryFn: () => getAllTurfs(params)
    })
}

export function useGetMyTurfs({
    page = 1,
    limit = 10,
}: Pick<IQueryParams, "page" | "limit"> = {}) {
    const pagination = { page, limit }

    return useQuery({
        queryKey: ["my-turfs", pagination],
        queryFn: () => getMyTurfs(page, limit),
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