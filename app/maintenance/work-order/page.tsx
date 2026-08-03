import WorkOrderDetails from "@/components/WorkOrderDetails";
import NavigationMenu from "@/src/components/nav-menu";

export default function WorkOrderDetailsPage() {
  return (
    <div className="w-full p-6">
      <NavigationMenu />
      <WorkOrderDetails />
    </div>
  );
}
