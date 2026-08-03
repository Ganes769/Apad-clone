import ResidentProfileContent from "@/components/ResidentProfileContent";
import NavigationMenu from "@/src/components/nav-menu";

export default function ResidentProfilePage() {
  return (
    <div className="w-full p-6">
      <NavigationMenu />
      <ResidentProfileContent />
    </div>
  );
}
