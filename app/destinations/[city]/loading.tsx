import React from "react";

export default function DestinationLoading() {
  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-pulse">
      {/* Top Hero Skeleton */}
      <div className="rounded-3xl bg-white border border-[#E8DFD3] p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 xl:col-span-3 h-[480px] rounded-2xl bg-[#EFE7D8]" />
          <div className="lg:col-span-8 xl:col-span-9 space-y-4">
            <div className="flex gap-2">
              <div className="h-6 w-32 rounded-full bg-[#EFE7D8]" />
              <div className="h-6 w-28 rounded-full bg-[#EFE7D8]" />
            </div>
            <div className="h-10 w-3/4 rounded-xl bg-[#EFE7D8]" />
            <div className="h-4 w-1/2 rounded-lg bg-[#EFE7D8]" />
            <div className="h-36 w-full rounded-2xl bg-[#FAF6EE]" />
            <div className="h-40 w-full rounded-2xl bg-[#FFFDF8] border border-[#E8DFD3]" />
          </div>
        </div>
      </div>

      {/* 2-Column Packages + Sticky Card Skeleton */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex-1 min-w-0 space-y-6 w-full">
          <div className="h-14 rounded-2xl bg-white border border-[#E8DFD3]" />
          <div className="h-80 rounded-3xl bg-white border border-[#E8DFD3]" />
        </div>
        <div className="w-full lg:w-[320px] xl:w-[340px] h-[420px] rounded-3xl bg-white border border-[#E8DFD3]" />
      </div>
    </div>
  );
}
