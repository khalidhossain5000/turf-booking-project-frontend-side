export interface ILoginPayload{
    email:string;
    password:string;
}



export const USER_ROLES=["PLAYER","OWNER","ADMIN"] as const

export type TUserRole="PLAYER" | "OWNER" | "ADMIN" 

export type UserStatus = "BANNED" | "ACTIVE" ;

export interface IUser {
  id: string;
  name: string;
  email: string;
  role: "OWNER" | "PLAYER" | "ADMIN";
  status: UserStatus;
}

export interface IUpdateUserStatus {
    userId:string;
    status:"BANNED" | "ACTIVE"
}

export interface IAdminUsersQuery {
  page?: number;
  limit?: number;
}

export interface IAdminUsersResponse {
  success: boolean;
  message: string;
  data: IUser[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface IUpdateUserStatusResponse {
  success: boolean;
  message: string;
  data: IUser;
}


export interface IRegisterPayload {
    name:string;
    email:string;
    password:string;
}

