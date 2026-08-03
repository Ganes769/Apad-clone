"use client";

import { useState } from "react";
import { ArrowDownUp, ChevronRight, Search } from "lucide-react";
import Link from "next/link";

type Resident = {
  id: string;
  name: string;
  userType: string;
  residentDoor: string;
  guestAccessDoors: string;
  phoneNumber: string;
};

const residents: Resident[] = Array.from({ length: 16 }, (_, index) => ({
  id: `resident-${index + 1}`,
  name: "John Doe",
  userType: "Household Admin",
  residentDoor: "55F",
  guestAccessDoors: "55F",
  phoneNumber: "617-849-2374",
}));

const columns = [
  { key: "name", label: "Name" },
  { key: "userType", label: "User Type" },
  { key: "residentDoor", label: "Resident Door" },
  { key: "guestAccessDoors", label: "Guest Access Doors" },
  { key: "phoneNumber", label: "Phone Number" },
] as const;

const pages = [1, 2, 3, 4, 5, 6];

export default function ResidentsContent() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(3);

  const filteredResidents = residents.filter((resident) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return (
      resident.name.toLowerCase().includes(query) ||
      resident.userType.toLowerCase().includes(query) ||
      resident.residentDoor.toLowerCase().includes(query) ||
      resident.guestAccessDoors.toLowerCase().includes(query) ||
      resident.phoneNumber.toLowerCase().includes(query)
    );
  });

  const allSelected =
    filteredResidents.length > 0 &&
    filteredResidents.every((resident) => selected.includes(resident.id));

  function toggleAll() {
    if (allSelected) {
      setSelected((prev) =>
        prev.filter((id) => !filteredResidents.some((r) => r.id === id)),
      );
      return;
    }
    setSelected((prev) => [
      ...new Set([...prev, ...filteredResidents.map((r) => r.id)]),
    ]);
  }

  function toggleOne(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <div className="pt-[30px]">
      <div className="flex items-center justify-between gap-4">
        <label className="relative flex w-full max-w-md items-center">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="w-full border border-black bg-white py-2 pl-3 pr-10 text-[18px] font-medium text-black placeholder:text-black outline-none"
          />
          <Search
            className="pointer-events-none absolute right-3 h-4 w-4 text-black"
            strokeWidth={2}
          />
        </label>

        <button
          type="button"
          className="shrink-0 bg-black px-4 py-2 text-[18px] font-medium text-white"
        >
          Add Resident
        </button>
      </div>

      <div className="mt-[30px] bg-grey-one p-4">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="border-b border-black/20">
                <th className="w-10 pb-3 pr-3">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label="Select all residents"
                    className="h-4 w-4 accent-black"
                  />
                </th>
                {columns.map((column) => (
                  <th key={column.key} className="pb-3 pr-4">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 text-[18px] font-bold text-black"
                    >
                      {column.label}
                      <ArrowDownUp className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredResidents.map((resident) => (
                <tr key={resident.id}>
                  <td className="py-2.5 pr-3 align-middle">
                    <input
                      type="checkbox"
                      checked={selected.includes(resident.id)}
                      onChange={() => toggleOne(resident.id)}
                      aria-label={`Select ${resident.name}`}
                      className="h-4 w-4 accent-black"
                    />
                  </td>
                  <td className="py-2.5 pr-4 text-[18px] font-medium text-blue">
                    <Link href="/residents/profile">{resident.name}</Link>
                  </td>
                  <td className="py-2.5 pr-4 text-[18px] font-medium text-black">
                    {resident.userType}
                  </td>
                  <td className="py-2.5 pr-4 text-[18px] font-medium text-blue">
                    {resident.residentDoor}
                  </td>
                  <td className="py-2.5 pr-4 text-[18px] font-medium text-blue">
                    {resident.guestAccessDoors}
                  </td>
                  <td className="py-2.5 text-[18px] font-medium text-black">
                    {resident.phoneNumber}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center border border-black bg-white px-3 py-1.5 text-[18px] font-medium text-black">
          {pages.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`px-1.5 ${
                currentPage === page ? "text-blue underline" : "text-black"
              }`}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            onClick={() =>
              setCurrentPage((page) => Math.min(page + 1, pages.length))
            }
            className="ml-1 px-1"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="border border-black bg-white px-3 py-1.5 text-[14px] font-medium text-black">
          Showing {filteredResidents.length} of 50
        </div>
      </div>
    </div>
  );
}
