import apiClient from "@/lib/apiClient"
import type { ICreateTurf, ITurfDetails, IUpdateTurfPayload } from "@/types"
import { IQueryParams } from "@/types/interface"

export function addTurf(payload: ICreateTurf) {
    const formData = new FormData()
    formData.append("data", JSON.stringify(payload.data))
    formData.append("image", payload.image)

    return apiClient("/turfs", {
        method: "POST",
        body: formData
    })
}


export function updateTurf(payload: IUpdateTurfPayload, id: string) {
    const formData = new FormData()

    formData.append("data", JSON.stringify(payload.data))

    if (payload.image) {
        formData.append("image", payload.image)
    }

    return apiClient(`/turfs/${id}`, {
        method: "PATCH",
        body: formData
    })
}

export function deleteTurf(id: string) {
    return apiClient(`/turfs/${id}`, {
        method: "DELETE",
    })
}

//get current owner all turf
export function getMyTurfs(  page = 1,
  limit = 10,) {
 
    return apiClient("/turfs/my-turfs", {  query: { page, limit } })
}

export function getAllTurfs(params: IQueryParams = {}) {
 
    return apiClient("/turfs", { query: params })
}

export function getTurfDetails(id: string) {
    return apiClient<{ data: ITurfDetails }>(`/turfs/${id}`)
}






export function getTurfSlots(id: string, date: string) {
  return apiClient(`/turfs/${id}/slots?date=${date}`);
}

