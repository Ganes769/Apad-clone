import { navBarOptions, navSecondOptions } from "../constants/navbarmenu";

export default function SideBar() {
  return (
    <div className="bg-black fixed left-0 top-0 h-screen ">
      <div className=" p-[20px] w-[200px] relative">
        <a className="text-2xl text-grey-three font-bold">APAD</a>
        <div className="bg-grey-three h-[1px] mb-2 mt-2"></div>
        <a className="text-2xl text-grey-two font-semibold">Manager</a>
        <div className="my-12 flex flex-col gap-1">
          {navBarOptions.map((item: any) => {
            return (
              <div key={item.id}>
                <a className="text-[18px] text-white font-medium " href="">
                  {item.name}
                </a>
              </div>
            );
          })}
        </div>
        <div className="bg-grey-three h-[1px] mb-2 mt-2"></div>
        <div className="my-12">
          {navSecondOptions.map((item: any) => {
            return (
              <div key={item.id}>
                <a className="text-[16px] text-white font-medium " href="">
                  {item.name}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
