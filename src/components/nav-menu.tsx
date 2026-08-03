import Link from "next/link";
import { Bell, HelpCircle, MapPin } from "lucide-react";

export default function NavigationMenu() {
  return (
    <div className=" top-0 z-50 bg-white pb-4">
      <div className="flex items-center w-full justify-between  gap-6">
        <div className="flex w-full max-w-lg items-center">
          <span className="font-medium text-[40px] text-grey-two">
            Dashboard:
          </span>
          <Link href="/" className="font-medium text-[40px] text-black">
            Home
          </Link>
        </div>
        <div className="flex w-full max-w-md items-center justify-end gap-5 text-black text-[16px]">
          <Link
            href="/residents/profile"
            className="flex items-center gap-2 text-center"
          >
            <MapPin className="h-4 w-4 shrink-0" strokeWidth={2} />
            <span>501 W 45 Street, New York, NY</span>
          </Link>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="flex items-center gap-1.5"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" strokeWidth={2} />
              <span>Alerts</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5"
              aria-label="Help"
            >
              <HelpCircle className="h-4 w-4" strokeWidth={2} />
              <span>Help</span>
            </button>
          </div>
        </div>
      </div>
      <div className="bg-black border border-black mt-[32px] min-w-full" />
    </div>
  );
}
