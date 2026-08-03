import DashBoardContent from "@/components/DashboardComponent";
import MaintenanceContent from "@/components/MaintenanceContent";
import DynamicTabs, { Tab } from "@/src/components/DynamicTabs";
import NavigationMenu from "@/src/components/nav-menu";
import SimpleStat from "@/src/components/simple-stat";
import { SmallStat } from "@/types/small-stat";

const stats: SmallStat[] = [
  {
    value: 3,
    details: "Total active residents",
  },
  {
    details: "Total active guests",
    value: 67,
  },
  {
    value: 77,
    details: "Total active staff",
  },
  {
    value: 12,
    details: "Total vacant units",
  },
];

const tabs: Tab[] = [
  {
    id: "main-dashboard",
    label: "Main Dashboard",
    content: <DashBoardContent />,
  },
  { id: "maintenance", label: "Maintenance", content: <MaintenanceContent /> },
];

export default function Dashboard() {
  return (
    <div className=" w-full p-6 ">
      {" "}
      <NavigationMenu />
      <SimpleStat stats={stats} />
      <DynamicTabs tabs={tabs} />
    </div>
  );
}
