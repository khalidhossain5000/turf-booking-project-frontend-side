import { Skeleton } from "@/components/ui/skeleton";

interface IProps {
  rows?: number;
  columns?: number;
}

// Loading placeholder for any table
const TableSkeleton = ({ rows = 6, columns = 5 }: IProps) => {
  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-card">
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="flex gap-4 p-4">
          {Array.from({ length: columns }, (_, column) => (
            <Skeleton key={column} className="h-5 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
};

export default TableSkeleton;