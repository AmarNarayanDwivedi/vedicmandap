import React from "react";
import { cn } from "@/lib/utils";

interface TableColumn<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  caption?: string;
  className?: string;
}

/**
 * Table matching Brand Style Guide:
 * Sand header row, thin gold/sand row dividers, 14px rounded card container.
 */
export function Table<T extends Record<string, unknown>>({
  columns,
  data,
  caption,
  className = "",
}: TableProps<T>) {
  return (
    <div className={cn("w-full overflow-x-auto my-6 border border-[#E8DFD3] rounded-2xl bg-[#FFFDF8] shadow-2xs", className)}>
      <table className="w-full text-left border-collapse text-xs sm:text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-gold/30 bg-[#EFE7D8]/80">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`py-3.5 px-4 font-heading font-normal text-sm sm:text-base text-charcoal tracking-wide ${
                  col.align === "center"
                    ? "text-center"
                    : col.align === "right"
                    ? "text-right"
                    : "text-left"
                } ${col.className || ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EFE7D8]">
          {data.map((row, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? "bg-[#FFFDF8] hover:bg-[#FAF6EE]/50 transition-colors" : "bg-[#FAF6EE]/30 hover:bg-[#FAF6EE]/70 transition-colors"}>
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`py-3.5 px-4 text-charcoal/85 ${
                    col.align === "center"
                      ? "text-center"
                      : col.align === "right"
                      ? "text-right"
                      : "text-left"
                  } ${col.className || ""}`}
                >
                  {col.render ? col.render(row) : (row[col.key] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
