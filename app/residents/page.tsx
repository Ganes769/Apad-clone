import ResidentsContent from "@/components/ResidentsContent";
import DynamicTabs, { Tab } from "@/src/components/DynamicTabs";
import NavigationMenu from "@/src/components/nav-menu";

const tabs: Tab[] = [
  {
    id: "residents",
    label: "Residents",
    content: <ResidentsContent />,
  },
];

export default function ResidentAndGuest() {
  return (
    <div className="w-full p-6">
      <NavigationMenu />
      <DynamicTabs tabs={tabs} />
    </div>
  );
}
