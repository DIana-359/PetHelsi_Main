"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/Icon";
import { Pulse } from "@/components/Pulse";
import { GlobalMessage } from "@/components/MyPet/GlobalMessage";
import CardsEmpty from "@/components/VetCards/CardsEmpty";
import CardsLoadError from "@/components/VetCards/CardsLoadError";
import CardItem from "@/components/VetCards/CardItem";
import PrimaryCardModal from "@/components/VetCards/PrimaryCardModal";
import { useGetCards } from "@/hooks/cards/useGetCards";
import { useUpdateCard } from "@/hooks/cards/useUpdateCard";
import { ICard } from "@/types/card";

export default function VetCardsContent() {
  const router = useRouter();
  const { data: cards, isLoading, isError, refetch } = useGetCards();
  const { mutate: updateCard, isPending } = useUpdateCard();

  const [pendingPrimary, setPendingPrimary] = useState<ICard | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleAddCard = () => router.push("/vet/cards/add-new-card");

  const handleConfirmPrimary = () => {
    if (!pendingPrimary) return;

    const { id, ...card } = pendingPrimary;

    updateCard(
      { id: String(id), card: { ...card, isPrimary: true } },
      {
        onSuccess: () => setPendingPrimary(null),
        onError: () => {
          setPendingPrimary(null);
          setErrorMessage("Не вдалося змінити основну картку");
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <Pulse />
      </div>
    );
  }

  // Without this branch a failed request falls through to the empty state,
  // telling the vet their cards are gone when they are only unreachable.
  if (isError) {
    return (
      <div className="flex h-full flex-col py-[8px] md:py-0">
        <CardsLoadError onRetry={() => refetch()} />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col py-[8px] md:py-0">
      <GlobalMessage
        visible={Boolean(errorMessage)}
        onClose={() => setErrorMessage("")}
        message={errorMessage}
        variant="warning"
      />

      {!cards || cards.length === 0 ? (
        <CardsEmpty onAddCard={handleAddCard} />
      ) : (
        <>
          <div className="mb-[24px] flex items-center justify-between gap-[16px]">
            <h3 className="text-[18px] font-[600] leading-[1] text-gray-900">
              Мої картки
            </h3>

            <Link
              href="/vet/cards/add-new-card"
              className="flex items-center gap-[8px] text-[14px] font-[400] leading-[1.4] text-primary-700 hover:text-primary-900">
              <Icon
                sprite="/sprites/sprite-sistem.svg"
                id="icon-plus"
                width="20px"
                height="20px"
                className="stroke-primary-700 text-primary-700"
              />
              Додати картку
            </Link>
          </div>

          <ul className="grid w-full max-w-[1048px] grid-cols-1 gap-[16px] md:grid-cols-2 2xl:grid-cols-3">
            {cards.map((card) => (
              <CardItem
                key={card.id}
                card={card}
                onMakePrimary={setPendingPrimary}
              />
            ))}
          </ul>
        </>
      )}

      <PrimaryCardModal
        card={pendingPrimary}
        isOpen={Boolean(pendingPrimary)}
        isLoading={isPending}
        onClose={() => setPendingPrimary(null)}
        onConfirm={handleConfirmPrimary}
      />
    </div>
  );
}
