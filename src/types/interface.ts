export interface IQueryParams {
    searchTerm?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

export interface ICreateBooking {
    turfId: string;
    date: string;
    startHour: number;
    endHour: number;
}

export interface IBookingPaginationParams {
    page?: number;
    limit?: number;
}