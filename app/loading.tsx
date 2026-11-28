import React from "react";

export default function GlobalLoading() {
  return (
    <div className="min-h-[70vh] max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-pulse">
      <div className="h-6 w-48 rounded-full bg-[#EFE7D8]" />
      <div className="rounded-3xl bg-[#FAF6EE] border border-[#E8DFD3] p-8 space-y-4">
        <div className="h-8 w-2/3 rounded-xl bg-[#EFE7D8]" />
        <div className="h-4 w-1/2 rounded-lg bg-[#EFE7D8]" />
        <div className="h-32 w-full rounded-2xl bg-[#FFFDF8]" />
      </div>
    </div>
  );
}
