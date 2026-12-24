import apiClient from "@/lib/apiClient"
import { ILoginPayload, IRegisterPayload } from "@/types"

export function userLogin(payload:ILoginPayload){
    
    return apiClient("/auth/login",{
        method:"POST",
        body:payload
    })
}

export function googleLogin(payload: { idToken: string ,role?:"ADMIN" | "PLAYER" | "OWNER"}){
    return apiClient("/auth/google-login",{
        method:"POST",
        body:payload
    })
}


export function getMe(){
    return apiClient("/auth/me")
}

//register


export function registerUser(payload:IRegisterPayload){
return apiClient("/auth/register",{
    method:"POST",
    body:payload
})
}


export function userLogout(){
    return apiClient("/auth/logout",{method:"POST"})
}
