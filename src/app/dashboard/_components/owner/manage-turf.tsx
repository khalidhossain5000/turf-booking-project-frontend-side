"use client"

import { useDeleteTurf, useGetMyTurfs } from "@/hooks";
import { useUrlListState } from "@/hooks/use-url-list-state.hook";

const ManageTurf = () => {
    const { page, limit } = useUrlListState();
    const { data, isPending, isError, refetch } = useGetMyTurfs({ page, limit });
    const { mutate, isPending: deleting } = useDeleteTurf()
    console.log(data, "my turfs")
    return (
        <div>

        </div>
    );
};

export default ManageTurf;