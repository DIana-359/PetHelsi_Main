"use client";
import { useUIStore } from "@/stores/useUIStore";
import OwnerNav from "@/components/Dashboard/OwnerNav";
import VetNav from "@/components/Dashboard/VetNav";
import { useProfile } from "@/hooks/owners/useProfile";
import { useDoctorProfile } from "@/hooks/doctors/useDoctorProfile";

export default function MobDashboardModal() {
  const isOpenModalDashboard = useUIStore(s => s.isOpenModalDashboard);
  const { data: owner } = useProfile();
  const { data: doctor } = useDoctorProfile();

  const isVet = !owner && !!doctor;

  return (
    <div
      className={`lg:hidden fixed top-[68px] right-0 z-50 overflow-y-auto w-full bg-background shadow-lg px-3 py-[32px] xs:px-6 transform transition-transform duration-500 ease-in-out ${
        isOpenModalDashboard
          ? "translate-x-0"
          : "translate-x-full pointer-events-none"
      }`}>
      {isVet ? <VetNav /> : <OwnerNav />}
    </div>
  );
}
