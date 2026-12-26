import {
    getAllUsers,
    getMe,
    googleLogin,
    registerUser,
    updateUserStatus,
    userLogin,
    userLogout,
} from "@/api"
import type { IAdminUsersQuery } from "@/types"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

export function useLogin(){
    return useMutation({
        mutationFn:userLogin
    })
}


export function useGoogleLogin(){
    return useMutation({
        mutationFn:googleLogin
    })
}



export function useRegisterUser(){
    return useMutation({
        mutationFn:registerUser
    })
}


export function useLogout(){
    return useMutation({
        mutationFn:userLogout
    })
}




export function useGetMe(){
    return useQuery({
        queryKey:["user"],
        queryFn:getMe,
        retry:false
    })
}

export function useGetAllUsers({
    page = 1,
    limit = 10,
}: IAdminUsersQuery = {}) {
    const pagination = { page, limit }

    return useQuery({
        queryKey: ["admin-users", pagination],
        queryFn: () => getAllUsers(pagination),
    })
}

export function useUpdateUserStatus() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: updateUserStatus,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["admin-users"] })
        },
    })
}