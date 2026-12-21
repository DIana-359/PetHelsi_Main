import { Suspense } from "react";
import CardsGlobalMessage from "@/components/VetCards/CardsGlobalMessage";
import VetCardsContent from "@/components/VetCards/VetCardsContent";

export default function VetCardsPage() {
  return (
    <>
      <Suspense fallback={null}>
        <CardsGlobalMessage />
      </Suspense>
      <VetCardsContent />
    </>
  );
}
