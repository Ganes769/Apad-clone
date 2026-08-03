import {
  BatteryWarning,
  Check,
  ChevronRight,
  Lock,
  Wrench,
} from "lucide-react";
import Link from "next/link";

type Priority = "High" | "Med" | "Low";

type RequestItem = {
  id: string;
  title: string;
  createdBy?: string;
  assignedTo?: string | null;
  priority: Priority;
  timeAgo: string;
  unread?: boolean;
  completed?: boolean;
};

type ActivityFeedItem = {
  id: string;
  text: string;
  actionLabel: "View" | "Open";
  variant?: "alert" | "default";
  icon: "battery" | "wrench" | "lock" | "check";
};

type MyTaskItem = {
  id: string;
  text: string;
  actionLabel: "View" | "Open";
  icon: "wrench" | "check";
};

type ActivityLogRow = {
  dateTime: string;
  user: string;
  action: string;
  workorderId: string;
  description: string;
  startingStatus: string;
  endingStatus: string;
};

const pendingRequests: RequestItem[] = [
  {
    id: "p1",
    title: "Dishwasher not working – 5F",
    createdBy: "Linda",
    assignedTo: null,
    priority: "High",
    timeAgo: "53 mins ago",
    unread: true,
  },
  {
    id: "p2",
    title: "AC Unit leaking – 2A",
    createdBy: "Tom",
    assignedTo: null,
    priority: "Med",
    timeAgo: "2 hours ago",
  },
  {
    id: "p3",
    title: "Lobby carpet stained",
    createdBy: "Front Desk",
    assignedTo: "Rick",
    priority: "Med",
    timeAgo: "4 hours ago",
  },
];

const inProgressRequests: RequestItem[] = [
  {
    id: "i1",
    title: "Broken window – Gym",
    createdBy: "Staff",
    assignedTo: "Mike",
    priority: "High",
    timeAgo: "1 hour ago",
  },
  {
    id: "i2",
    title: "Elevator button stuck – Lobby",
    createdBy: "Resident",
    assignedTo: "Rick",
    priority: "Med",
    timeAgo: "3 hours ago",
  },
];

const todayRequests: RequestItem[] = [
  {
    id: "t1",
    title: "Lightbulb out – Hallway 3",
    priority: "Low",
    timeAgo: "6 hours ago",
    completed: true,
  },
  {
    id: "t2",
    title: "Package room lock issue",
    createdBy: "Security",
    assignedTo: "Mike",
    priority: "Med",
    timeAgo: "5 hours ago",
  },
];

const activityFeed: ActivityFeedItem[] = [
  {
    id: "a1",
    text: "Unit 5F Lock has reached critical battery. Please change now!",
    actionLabel: "View",
    variant: "alert",
    icon: "battery",
  },
  {
    id: "a2",
    text: "Linda opened a maintenance request ticket",
    actionLabel: "View",
    icon: "wrench",
  },
  {
    id: "a3",
    text: "Mike updated Workorder #2187 status",
    actionLabel: "View",
    icon: "wrench",
  },
  {
    id: "a4",
    text: "Rick completed Maintenance Request #2102",
    actionLabel: "View",
    icon: "wrench",
  },
  {
    id: "a5",
    text: "Rick requested access to Unit 67A.",
    actionLabel: "View",
    icon: "lock",
  },
];

const myTasks: MyTaskItem[] = [
  {
    id: "m1",
    text: "Maintenance Request #2934 for Lobby Carpet",
    actionLabel: "View",
    icon: "wrench",
  },
  {
    id: "m2",
    text: "Walkthrough Checklist",
    actionLabel: "Open",
    icon: "check",
  },
];

const activityLog: ActivityLogRow[] = [
  {
    dateTime: "08/03/26 1:12 PM",
    user: "Linda",
    action: "Created",
    workorderId: "WO-2941",
    description: "Dishwasher not working – 5F",
    startingStatus: "—",
    endingStatus: "Pending",
  },
  {
    dateTime: "08/03/26 12:40 PM",
    user: "Mike",
    action: "Assigned",
    workorderId: "WO-2938",
    description: "Broken window – Gym",
    startingStatus: "Pending",
    endingStatus: "In-progress",
  },
  {
    dateTime: "08/03/26 11:05 AM",
    user: "Rick",
    action: "Completed",
    workorderId: "WO-2910",
    description: "Lightbulb out – Hallway 3",
    startingStatus: "In-progress",
    endingStatus: "Completed",
  },
  {
    dateTime: "08/03/26 10:22 AM",
    user: "Tom",
    action: "Created",
    workorderId: "WO-2935",
    description: "AC Unit leaking – 2A",
    startingStatus: "—",
    endingStatus: "Pending",
  },
  {
    dateTime: "08/03/26 9:15 AM",
    user: "Front Desk",
    action: "Created",
    workorderId: "WO-2934",
    description: "Lobby carpet stained",
    startingStatus: "—",
    endingStatus: "Pending",
  },
];

function PriorityLabel({ priority }: { priority: Priority }) {
  return (
    <span
      className={`text-[18px] ${
        priority === "High" ? "text-red" : "text-black"
      }`}
    >
      Priority {priority}
    </span>
  );
}

function RequestCard({ item }: { item: RequestItem }) {
  const muted = item.completed;

  return (
    <Link
      href="/maintenance/work-order"
      className="flex w-full items-start gap-2 py-3 text-left"
    >
      <div className="mt-2 w-2 shrink-0">
        {item.unread ? (
          <span className="block h-2 w-2 rounded-full bg-blue" />
        ) : null}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <p
            className={`text-[18px] leading-snug ${
              muted ? "text-grey-two" : "text-black"
            }`}
          >
            {item.title}
          </p>
          <div className="shrink-0 text-right">
            {muted ? (
              <span className="text-[18px] text-grey-two">
                Priority {item.priority}
              </span>
            ) : (
              <PriorityLabel priority={item.priority} />
            )}
          </div>
        </div>

        <div className="mt-1 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {item.completed ? (
              <p className="text-[18px] font-bold uppercase text-blue">
                Completed
              </p>
            ) : (
              <>
                <p className="text-[18px] text-black">
                  Created by: {item.createdBy}
                </p>
                <p className="text-[18px] text-black">
                  Assigned to:{" "}
                  <span className={item.assignedTo ? "text-blue" : "text-black"}>
                    {item.assignedTo ?? "None"}
                  </span>
                </p>
              </>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <span
              className={`text-[18px] ${
                muted ? "text-grey-two" : "text-black"
              }`}
            >
              {item.timeAgo}
            </span>
            <ChevronRight
              className={`h-4 w-4 ${muted ? "text-grey-two" : "text-black"}`}
              strokeWidth={2}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

function RequestColumn({
  title,
  items,
}: {
  title: string;
  items: RequestItem[];
}) {
  return (
    <section className="min-w-0 flex-1 rounded bg-grey-one p-4">
      <h2 className="text-[26px] font-bold leading-none text-black">{title}</h2>
      <div className="mt-3 divide-y divide-black/10">
        {items.map((item) => (
          <RequestCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

function FeedIcon({
  icon,
  alert,
}: {
  icon: ActivityFeedItem["icon"] | MyTaskItem["icon"];
  alert?: boolean;
}) {
  const className = `h-5 w-5 shrink-0 ${alert ? "text-red" : "text-black"}`;

  switch (icon) {
    case "battery":
      return <BatteryWarning className={className} strokeWidth={1.75} />;
    case "lock":
      return <Lock className={className} strokeWidth={1.75} />;
    case "check":
      return <Check className={className} strokeWidth={1.75} />;
    case "wrench":
    default:
      return <Wrench className={className} strokeWidth={1.75} />;
  }
}

function SidebarListItem({
  text,
  actionLabel,
  icon,
  variant = "default",
}: {
  text: string;
  actionLabel: "View" | "Open";
  icon: ActivityFeedItem["icon"] | MyTaskItem["icon"];
  variant?: "alert" | "default";
}) {
  const isAlert = variant === "alert";

  return (
    <div className="flex items-start justify-between gap-3 py-3">
      <div className="min-w-0">
        <p
          className={`text-[15px] font-bold leading-snug ${
            isAlert ? "text-red" : "text-black"
          }`}
        >
          {text}
        </p>
        <button
          type="button"
          className="mt-1 text-[18px] font-bold underline text-blue"
        >
          {actionLabel}
        </button>
      </div>
      <FeedIcon icon={icon} alert={isAlert} />
    </div>
  );
}

export default function MaintenanceContent() {
  return (
    <div className="flex gap-4 pt-4">
      <div className="min-w-0 flex-1 space-y-4">
        <div className="flex gap-4">
          <RequestColumn title="Pending Requests" items={pendingRequests} />
          <RequestColumn title="In-progress" items={inProgressRequests} />
          <RequestColumn title="Today" items={todayRequests} />
        </div>

        <section className="rounded bg-grey-one p-4">
          <h2 className="text-[26px] font-bold leading-none text-black">
            Activity
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="text-[18px] text-black">
                  <th className="pb-3 pr-4 font-medium">Date & Time</th>
                  <th className="pb-3 pr-4 font-medium">User</th>
                  <th className="pb-3 pr-4 font-medium">Action</th>
                  <th className="pb-3 pr-4 font-medium">Workorder ID</th>
                  <th className="pb-3 pr-4 font-medium">Description</th>
                  <th className="pb-3 pr-4 font-medium">Starting Status</th>
                  <th className="pb-3 font-medium">Ending Status</th>
                </tr>
              </thead>
              <tbody>
                {activityLog.map((row) => (
                  <tr
                    key={`${row.workorderId}-${row.dateTime}`}
                    className="text-[18px] text-black"
                  >
                    <td className="py-2 pr-4 align-top whitespace-nowrap">
                      {row.dateTime}
                    </td>
                    <td className="py-2 pr-4 align-top">{row.user}</td>
                    <td className="py-2 pr-4 align-top">{row.action}</td>
                    <td className="py-2 pr-4 align-top">{row.workorderId}</td>
                    <td className="py-2 pr-4 align-top">{row.description}</td>
                    <td className="py-2 pr-4 align-top">{row.startingStatus}</td>
                    <td className="py-2 align-top">{row.endingStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <aside className="w-[280px] shrink-0 rounded bg-grey-one p-4">
        <h2 className="text-[26px] font-bold leading-none text-black">
          Activity
        </h2>
        <div className="mt-2 divide-y divide-black/10">
          {activityFeed.map((item) => (
            <SidebarListItem
              key={item.id}
              text={item.text}
              actionLabel={item.actionLabel}
              icon={item.icon}
              variant={item.variant}
            />
          ))}
        </div>

        <div className="my-3 border-t border-black/20" />

        <h2 className="text-[26px] font-bold leading-none text-black">
          My Tasks
        </h2>
        <div className="mt-2 divide-y divide-black/10">
          {myTasks.map((item) => (
            <SidebarListItem
              key={item.id}
              text={item.text}
              actionLabel={item.actionLabel}
              icon={item.icon}
            />
          ))}
        </div>
      </aside>
    </div>
  );
}
