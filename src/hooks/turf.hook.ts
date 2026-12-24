import { addTurf } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useAddTurf() {
      const queryClient = useQueryClient()
    return useMutation({
        mutationFn: addTurf,
        onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-turfs"] })
    }
  
    })
}