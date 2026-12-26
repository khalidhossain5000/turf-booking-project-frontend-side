import apiClient from "@/lib/apiClient"
import type {
    IAdminUsersQuery,
    IAdminUsersResponse,
    ILoginPayload,
    IRegisterPayload,
    IUpdateUserStatus,
    IUpdateUserStatusResponse,
} from "@/types"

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

export function getAllUsers({
  page = 1,
  limit = 10,
}: IAdminUsersQuery = {}) {
  return apiClient<IAdminUsersResponse>("/auth/users", {
    query: { page, limit },
  })
}

export function updateUserStatus({ userId, status }: IUpdateUserStatus) {
  return apiClient<IUpdateUserStatusResponse>(
    `/auth/users/${encodeURIComponent(userId)}/status`,
    {
      method: "PATCH",
      body: { status },
    },
  )
}
