"use client";

import { useState } from "react";
import { ArrowDownUp, Wrench } from "lucide-react";

type AccessRow = {
  id: string;
  door: string;
  repeats: string;
  start: string;
  end: string;
  createdDate: string;
  createdBy: string;
};

type RelatedPerson = {
  id: string;
  name: string;
  userType: string;
  relatedDoor: string;
  accessRange: string;
  phoneNumber: string;
};

const accessRows: AccessRow[] = [
  {
    id: "a1",
    door: "55F",
    repeats: "Does not repeat",
    start: "01/04/21 12:00 am",
    end: "01/04/22 12:00 am",
    createdDate: "01/04/21 12:00 am",
    createdBy: "Linda White",
  },
  {
    id: "a2",
    door: "Main Entry-1",
    repeats: "Does not repeat",
    start: "01/04/21 12:00 am",
    end: "01/04/22 12:00 am",
    createdDate: "01/04/21 12:00 am",
    createdBy: "Linda White",
  },
  {
    id: "a3",
    door: "Gym Room",
    repeats: "Does not repeat",
    start: "01/04/21 12:00 am",
    end: "01/04/22 12:00 am",
    createdDate: "01/04/21 12:00 am",
    createdBy: "Linda White",
  },
];

const relatedResidents: RelatedPerson[] = [
  {
    id: "r1",
    name: "John Amerson",
    userType: "Resident Admin",
    relatedDoor: "55F",
    accessRange: "1/4/21 to 1/4/22",
    phoneNumber: "617/849-2347",
  },
];

function SortHeader({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1 text-[16px] font-bold text-black"
    >
      {label}
      <ArrowDownUp className="h-3.5 w-3.5" strokeWidth={2} />
    </button>
  );
}

function ProfileInfoItem({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-[16px] font-medium text-black">
      {label}: {value}
    </p>
  );
}

export default function ResidentProfileContent() {
  const [selectedAccess, setSelectedAccess] = useState<string[]>([]);
  const [selectedRelated, setSelectedRelated] = useState<string[]>([]);

  const allAccessSelected =
    accessRows.length > 0 &&
    accessRows.every((row) => selectedAccess.includes(row.id));

  const allRelatedSelected =
    relatedResidents.length > 0 &&
    relatedResidents.every((row) => selectedRelated.includes(row.id));

  function toggleAccessAll() {
    setSelectedAccess(allAccessSelected ? [] : accessRows.map((row) => row.id));
  }

  function toggleRelatedAll() {
    setSelectedRelated(
      allRelatedSelected ? [] : relatedResidents.map((row) => row.id)
    );
  }

  function toggleOne(
    id: string,
    selected: string[],
    setSelected: (value: string[]) => void
  ) {
    setSelected(
      selected.includes(id)
        ? selected.filter((item) => item !== id)
        : [...selected, id]
    );
  }

  return (
    <div className="pt-6">
      <div className="flex items-start justify-between gap-6">
        <div className="flex items-start gap-6">
          <div className="flex flex-col items-center">
            <div className="h-[120px] w-[120px] rounded-full bg-grey-one" />
            <button
              type="button"
              className="mt-2 text-[10px] font-medium text-blue"
            >
              Change profile picture
            </button>
          </div>

          <div>
            <h1 className="text-[30px] font-bold text-black">Jose Caldwell</h1>
            <div className="mt-3 grid grid-cols-2 gap-x-16 gap-y-1">
              <ProfileInfoItem label="Email" value="jcad@gmail.com" />
              <ProfileInfoItem label="Created by" value="Linda White" />
              <ProfileInfoItem label="Type" value="Resident Admin" />
              <ProfileInfoItem label="Created date" value="11/15/20" />
              <ProfileInfoItem label="Phone" value="617/843-9123" />
            </div>
          </div>
        </div>

        <button
          type="button"
          className="shrink-0 bg-black px-4 py-2 text-[16px] font-medium text-white"
        >
          Edit Profile
        </button>
      </div>

      <section className="mt-10">
        <h2 className="text-[26px] font-bold text-black">Access</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="bg-grey-one">
                <th className="w-10 px-3 py-3">
                  <input
                    type="checkbox"
                    checked={allAccessSelected}
                    onChange={toggleAccessAll}
                    aria-label="Select all access rows"
                    className="h-4 w-4 accent-black"
                  />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Door" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Repeats" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Start Date/Time" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="End Date/Time" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Created Date" />
                </th>
                <th className="px-3 py-3 text-[16px] font-bold text-black">
                  Created by
                </th>
                <th className="px-3 py-3" />
              </tr>
            </thead>
            <tbody>
              {accessRows.map((row) => (
                <tr key={row.id} className="border-b border-black/10">
                  <td className="px-3 py-3">
                    <input
                      type="checkbox"
                      checked={selectedAccess.includes(row.id)}
                      onChange={() =>
                        toggleOne(row.id, selectedAccess, setSelectedAccess)
                      }
                      aria-label={`Select ${row.door}`}
                      className="h-4 w-4 accent-black"
                    />
                  </td>
                  <td className="px-3 py-3 text-[16px] font-bold text-blue">
                    {row.door}
                  </td>
                  <td className="px-3 py-3 text-[16px] text-black">
                    {row.repeats}
                  </td>
                  <td className="px-3 py-3 text-[16px] text-black">{row.start}</td>
                  <td className="px-3 py-3 text-[16px] text-black">{row.end}</td>
                  <td className="px-3 py-3 text-[16px] text-black">
                    {row.createdDate}
                  </td>
                  <td className="px-3 py-3 text-[16px] text-black">
                    {row.createdBy}
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button
                      type="button"
                      className="text-[16px] font-bold text-blue"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            className="bg-black px-4 py-2 text-[16px] font-medium text-white"
          >
            New Access
          </button>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-[26px] font-bold text-black">Related Residents</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="bg-grey-one">
                <th className="w-10 px-3 py-3">
                  <input
                    type="checkbox"
                    checked={allRelatedSelected}
                    onChange={toggleRelatedAll}
                    aria-label="Select all related residents"
                    className="h-4 w-4 accent-black"
                  />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Name" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="User Type" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Related Door" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Access Start-End" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Phone Number" />
                </th>
                <th className="px-3 py-3" />
              </tr>
            </thead>
            <tbody>
              {relatedResidents.map((person) => (
                <tr key={person.id} className="border-b border-black/10">
                  <td className="px-3 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRelated.includes(person.id)}
                      onChange={() =>
                        toggleOne(person.id, selectedRelated, setSelectedRelated)
                      }
                      aria-label={`Select ${person.name}`}
                      className="h-4 w-4 accent-black"
                    />
                  </td>
                  <td className="px-3 py-3 text-[16px] font-bold text-blue">
                    {person.name}
                  </td>
                  <td className="px-3 py-3 text-[16px] text-black">
                    {person.userType}
                  </td>
                  <td className="px-3 py-3 text-[16px] font-bold text-blue">
                    {person.relatedDoor}
                  </td>
                  <td className="px-3 py-3 text-[16px] text-black">
                    {person.accessRange}
                  </td>
                  <td className="px-3 py-3 text-[16px] font-bold text-blue">
                    {person.phoneNumber}
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button
                      type="button"
                      className="text-[16px] font-bold text-blue"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-[26px] font-bold text-black">Related Guests</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="bg-grey-one">
                <th className="w-10 px-3 py-3">
                  <input
                    type="checkbox"
                    aria-label="Select all related guests"
                    className="h-4 w-4 accent-black"
                  />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Name" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="User Type" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Related Door" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Access Start-End" />
                </th>
                <th className="px-3 py-3">
                  <SortHeader label="Phone Number" />
                </th>
                <th className="px-3 py-3" />
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={7}
                  className="px-3 py-10 text-center text-[16px] text-black"
                >
                  No related guest to view
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-[26px] font-bold text-black">
          Pending Maintenance Request
        </h2>
        <div className="mt-3 flex items-center gap-3 bg-light-blue px-4 py-4">
          <Wrench className="h-5 w-5 shrink-0 text-black" strokeWidth={2} />
          <p className="text-[16px] font-medium text-black">
            Jose opened a maintenance request ticket
          </p>
        </div>
      </section>
    </div>
  );
}
