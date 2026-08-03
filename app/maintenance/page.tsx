import MaintenanceContent from "@/components/MaintenanceContent";
import NavigationMenu from "@/src/components/nav-menu";

export default function Maintenance() {
  return (
    <div className="w-full p-6">
      <NavigationMenu />
      <MaintenanceContent />
    </div>
  );
}
