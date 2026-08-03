type ActivityEntry = {
  title: string;
  timestamp: string;
  detail?: string;
};

type ActivityGroup = {
  date: string;
  entries: ActivityEntry[];
};

const metadata = [
  { label: "Requested by", value: "Jose Cadwell" },
  { label: "Requestor Type", value: "Resident" },
  { label: "Requestor Phone", value: "617-849-2374", href: "tel:6178492374" },
  { label: "Last Modified", value: "1/22/2022 at 10:30 am" },
  { label: "Created Date", value: "1/22/2022 at 10:30 am" },
];

const activityGroups: ActivityGroup[] = [
  {
    date: "January 22, 2022",
    entries: [
      {
        title: "Work Order Scheduled by Linda White",
        timestamp: "1/23/2022 at 10:30 am",
        detail: "Scheduled for 1/23/2022 8:30 am",
      },
    ],
  },
  {
    date: "January 20, 2022",
    entries: [
      {
        title: "Assigned to John Doe by Linda White",
        timestamp: "1/20/2022 at 11:43 pm",
      },
      {
        title: "Note by Jack Yee",
        timestamp: "1/20/2022 at 11:43 pm",
        detail:
          "The resident would like to be at the apartment during maintenance",
      },
    ],
  },
  {
    date: "January 19, 2022",
    entries: [
      {
        title: "Maintenance Requested Created by Jose Cadwell",
        timestamp: "1/19/2022 at 11:43 pm",
        detail: "This maintenance request was created from Resident app",
      },
    ],
  },
];

function Field({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-[16px] font-medium text-black">{label}</p>
      <p className="mt-1 text-[18px] font-bold text-black">{value}</p>
    </div>
  );
}

export default function WorkOrderDetails() {
  return (
    <div className="flex gap-0 pt-4">
      <section className="min-w-0 flex-[1.15] bg-white pr-8">
        <h1 className="text-[32px] font-bold leading-none text-black">
          Details
        </h1>

        <div className="mt-6 grid grid-cols-2 gap-8">
          <Field label="Subject" value="Dishwasher leaking" />
          <Field label="Status" value="COMPLETE" />
        </div>

        <div className="mt-6">
          <p className="text-[16px] font-medium text-black">Description</p>
          <p className="mt-1 text-[18px] font-bold text-black">
            Dishwasher leaking, does not turn on, need to fix URGENT!
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-8">
          <Field label="Property / Unit" value="501 W 45 St., 5F" />
          <Field label="Resident" value="Jose Cadwell" />
        </div>

        <div className="mt-6">
          <p className="text-[16px] font-medium text-black">Note</p>
          <p className="mt-1 text-[18px] font-bold text-black">
            The resident would like to be in the apartment during maintenance.
          </p>
        </div>

        <div className="mt-6 inline-block border border-red px-4 py-2">
          <p className="text-[18px] font-bold text-red">Priority: High</p>
        </div>

        <div className="mt-6 border-t border-black/20 pt-5">
          <p className="text-[18px] text-black">
            Assigned to{" "}
            <span className="font-bold text-blue">Linda White</span>
          </p>
          <p className="mt-2 text-[18px] text-black">
            Scheduled for: <span className="font-bold">1/23/2022</span>
          </p>
          <div className="mt-2 flex gap-10 text-[18px] text-black">
            <p>
              Start: <span className="font-bold">9:45 am</span>
            </p>
            <p>
              End: <span className="font-bold">10:45 am</span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            className="bg-black px-6 py-2 text-[18px] font-medium text-white"
          >
            Edit
          </button>
          <button
            type="button"
            className="bg-black px-6 py-2 text-[18px] font-medium text-white"
          >
            Delete
          </button>
        </div>

        <div className="mt-10 space-y-3">
          {metadata.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-6 text-[18px] font-medium text-black"
            >
              <span>{item.label}</span>
              {item.href ? (
                <a href={item.href} className="text-blue">
                  {item.value}
                </a>
              ) : (
                <span>{item.value}</span>
              )}
            </div>
          ))}
        </div>
      </section>

      <aside className="min-w-0 flex-1 bg-grey-one p-6">
        <h2 className="text-[32px] font-bold leading-none text-black">
          Activity
        </h2>

        <div className="mt-6">
          <h3 className="text-[22px] font-bold text-black">Upcoming</h3>
          <p className="mt-2 text-[18px] font-bold text-black">
            Work Order for 1/23/2022 8:30 am
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {activityGroups.map((group) => (
            <div key={group.date} className="border-t border-black/20 pt-4">
              <h4 className="text-[18px] font-bold text-black">{group.date}</h4>
              <div className="mt-3 space-y-4">
                {group.entries.map((entry) => (
                  <div key={`${entry.title}-${entry.timestamp}`}>
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-[18px] font-bold text-black">
                        {entry.title}
                      </p>
                      <p className="shrink-0 text-[18px] text-black">
                        {entry.timestamp}
                      </p>
                    </div>
                    {entry.detail ? (
                      <p className="mt-1 text-[18px] text-black">{entry.detail}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
