"use client";
import React from "react";
import { Calendar } from "./ui/calendar";
import { Card } from "./ui/card";

export default function DashBoardContent() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  return (
    <div className="flex ">
      <div>
        <div className="flex gap-[14px] items-center ">
          <Card>
            <div className="text-black font-bold text-[26px]">Maintenenace</div>
            <div className="flex justify-between items-center">
              <div className="text-[18px] text-black">Pending Requests</div>
              <div className="text-[18px] font-bold underline  text-blue">
                3
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-[18px] text-black">Scheduled Workorder</div>
              <div className="text-[18px] font-bold underline  text-blue">
                6
              </div>
            </div>{" "}
            <div className="flex justify-between items-center">
              <div className="text-[18px] text-black">Completed</div>
              <div className="text-[18px] font-bold underline  text-blue">
                4
              </div>
            </div>
          </Card>
          <Card>
            <div className="text-black font-bold text-[26px]">Unit Stats</div>
            <div className="flex justify-between items-center">
              <div className="text-[18px] text-black">Total Units</div>
              <div className="text-[18px] font-bold underline  text-blue">
                3
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-[18px] text-black">Occupied Units</div>
              <div className="text-[18px] font-bold underline  text-blue">
                3
              </div>
            </div>{" "}
            <div className="flex justify-between items-center">
              <div className="text-[18px] text-black">Vacant Units</div>
              <div className="text-[18px] font-bold underline  text-blue">
                3
              </div>
            </div>
          </Card>{" "}
          <Card>
            <div className="text-black font-bold text-[26px]">User Stats</div>
            <div className="flex justify-between items-center">
              <div className="text-[18px] text-black">Total Staff</div>
              <div className="text-[18px] font-bold underline  text-blue">
                11
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-[18px] text-black">Total Residents</div>
              <div className="text-[18px] font-bold underline  text-blue">
                22
              </div>
            </div>{" "}
          </Card>
        </div>
        <Calendar
          className="my-4"
          mode="single"
          selected={date}
          onSelect={setDate}
          captionLayout="dropdown"
        />
      </div>
      <Card className="ml-4 justify-baseline">
        <div className="flex flex-col items-start font-bold  text-red text-[15px]">
          Unit 5F Lock has reached critical battery. Please change now!
          <button className="text-[18px] font-bold underline  text-blue">
            view
          </button>
        </div>
        <div className="flex flex-col items-start font-bold  text-black text-[15px]">
          Unit 5F Lock has reached critical battery. Please change now!
          <button className="text-[18px] font-bold underline  text-blue">
            view
          </button>
        </div>{" "}
        <div className="flex flex-col items-start font-bold  text-black text-[15px]">
          Unit 5F Lock has reached critical battery. Please change now!
          <button className="text-[18px] font-bold underline  text-blue">
            view
          </button>
        </div>{" "}
        <div className="flex flex-col items-start font-bold text-ext-[15px]">
          Unit 5F Lock has reached critical battery. Please change now!
          <button className="text-[18px] font-bold underline  text-blue">
            view
          </button>
        </div>{" "}
        <div className="flex flex-col items-start font-bold  text-black text-[15px]">
          Unit 5F Lock has reached critical battery. Please change now!
          <button className="text-[18px] font-bold underline  text-blue">
            view
          </button>
        </div>
      </Card>
    </div>
  );
}
