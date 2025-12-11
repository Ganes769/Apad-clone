export default function NavigationMenu() {
  return (
    <div className=" top-0 z-50 bg-white pb-4">
      <div className="flex items-center w-full justify-between  gap-6">
        <div className="flex w-full max-w-lg items-center">
          <span className="font-medium text-[40px] text-grey-two">
            Dashboard:
          </span>
          <a className="font-medium text-[40px] text-black" href="">
            Home
          </a>
        </div>
        <div className="flex w-full max-w-md items-center text-black text-[16px]">
          <div className="flex items-center justify-center text-center">
            501 W 45 Street, New York, NY
          </div>
          <div>icons</div>
        </div>
      </div>
      <div className="bg-black border border-black mt-[32px] min-w-full" />
    </div>
  );
}
