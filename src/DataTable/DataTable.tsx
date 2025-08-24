import  { useMemo, useState } from "react";
import { cn } from "../utils/cn";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  className?: string;
  emptyMessage?: string;
}

export function DataTable<T>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  className,
  emptyMessage = "No data",
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const handleSort = (key: string) => {
    setSortKey(key);
    setSortOrder((prev) => (sortKey === key ? (prev === "asc" ? "desc" : "asc") : "asc"));
  };

  const toggleRow = (idx: number) => {
    const next = new Set(selected);
    if (next.has(idx)) next.delete(idx);
    else next.add(idx);
    setSelected(next);
    onRowSelect?.(Array.from(next).map((i) => data[i]));
  };

  const toggleAll = () => {
    if (selected.size === data.length) {
      setSelected(new Set());
      onRowSelect?.([]);
    } else {
      const all = new Set<number>(data.map((_, i) => i));
      setSelected(all);
      onRowSelect?.(data.slice());
    }
  };

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return data;
    const dir = sortOrder === "asc" ? 1 : -1;
    return [...data].sort((a, b) => {
      const va = a[col.dataIndex];
      const vb = b[col.dataIndex];
      if (va == null && vb == null) return 0;
      if (va == null) return -dir;
      if (vb == null) return dir;
      if (typeof va === "number" && typeof vb === "number") return (va - vb) * dir;
      return String(va).localeCompare(String(vb)) * dir;
    });
  }, [data, columns, sortKey, sortOrder]);

  if (loading) {
    return (
      <div className="w-full max-w-4xl mx-auto p-6 bg-pink-50 dark:bg-gray-50 animate-pulse rounded-2xl shadow-md">
        <div className="h-6 w-48 mb-4 rounded bg-gray-200 dark:bg-gray-100" />
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-12 w-full rounded bg-gray-100 dark:bg-gray-200" />
          ))}
        </div>
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="w-full max-w-4xl mx-auto p-8 text-center text-gray-600 dark:text-gray-700 border border-dashed rounded-2xl">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={cn(" w-full max-w-2xl mx-auto overflow-x-auto rounded-2xl border border-gray-50 dark:border-gray-200 shadow-lg", className)}>
      <table className=" w-full border-collapse text-left text-base">
        <thead className="bg-gray-50">
          <tr>
            {selectable && (
              <th className="w-10 px-4 py-3 text-center border-b border-gray-300">
                <input
                  type="checkbox"
                  checked={selected.size === data.length}
                  onChange={toggleAll}
                  className="h-4 w-4 text-blue-500 rounded focus:ring-2 focus:ring-blue-300"
                />
              </th>
            )}
            {columns.map((col) => {
              const isSorted = sortKey === col.key;
              return (
                <th
                  key={col.key}
                  className={cn(
                    "px-4 py-3 font-semibold select-none border-b border-gray-300",
                    col.sortable && "cursor-pointer"
                  )}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <span className="flex items-center gap-2">
                    {col.title}
                    {col.sortable && (
                      <span className="text-sm" aria-hidden>
                        {isSorted ? (sortOrder === "asc" ? "▲" : "▼") : "↕"}
                      </span>
                    )}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {sortedData.map((row, idx) => (
            <tr
              key={idx}
              className={cn(
                "transition hover:bg-gray-100 duration-300",
                idx % 2 === 0 ? "bg-white" : "bg-gray-50",
                selectable && selected.has(idx) && "bg-blue-50/40"
              )}
            >
              {selectable && (
                <td className="w-10 px-4 py-2 text-center border-b border-gray-200">
                  <input
                    type="checkbox"
                    checked={selected.has(idx)}
                    onChange={() => toggleRow(idx)}
                    className="h-4 w-4 text-blue-500 rounded focus:ring-2 focus:ring-blue-300"
                  />
                </td>
              )}
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-2 border-b border-gray-200 text-gray-800">
                  {String(row[col.dataIndex] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

