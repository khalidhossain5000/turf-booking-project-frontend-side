import apiClient from "@/lib/apiClient"
import { ICreateTurf } from "@/types"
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






export function getAllTurfs(params: IQueryParams = {}) {
 
    return apiClient("/turfs", { query: params })
}

export function getTurfDetails(id:string){
    return apiClient(`/turfs/${id}`)
}








export function getTurfSlots(id:string){
    
}