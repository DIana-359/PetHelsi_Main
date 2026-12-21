"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import GoBack from "@/components/GoBack";
import Icon from "@/components/Icon";
import { Pulse } from "@/components/Pulse";
import { GlobalMessage } from "@/components/MyPet/GlobalMessage";
import CardForm from "@/components/VetCards/CardForm";
import CardsLoadError from "@/components/VetCards/CardsLoadError";
import DeleteCardModal from "@/components/VetCards/DeleteCardModal";
import { useGetCards } from "@/hooks/cards/useGetCards";
import { useUpdateCard } from "@/hooks/cards/useUpdateCard";
import { useDeleteCard } from "@/hooks/cards/useDeleteCard";
import { cardSchema, CardFormValues } from "@/utils/schemas/card.schemas";
import { normalizeIban } from "@/utils/validation/validationCard";

interface EditCardFormProps {
  id: string;
}

export default function EditCardForm({ id }: EditCardFormProps) {
  const router = useRouter();

  // The backend has no GET by id for cards, so the record comes from the list.
  const { data: cards, isLoading, isFetching, isError, refetch } = useGetCards();
  const card = cards?.find((item) => String(item.id) === id);

  const { mutateAsync: updateCard, isPending: isUpdating } = useUpdateCard();
  const { mutate: deleteCard, isPending: isDeleting } = useDeleteCard();

  const [errorMessage, setErrorMessage] = useState("");
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const form = useForm<CardFormValues>({
    resolver: zodResolver(cardSchema),
    mode: "onTouched",
    defaultValues: {
      surname: "",
      name: "",
      patronymic: "",
      iban: "",
      tin: "",
      isPrimary: false,
    },
  });

  const { reset } = form;

  useEffect(() => {
    if (!card) return;

    reset({
      surname: card.surname ?? "",
      name: card.name ?? "",
      patronymic: card.patronymic ?? "",
      iban: card.iban ?? "",
      tin: card.tin ?? "",
      isPrimary: card.isPrimary ?? false,
    });
  }, [card, reset]);

  const onSubmit = async (values: CardFormValues) => {
    try {
      await updateCard({
        id,
        card: { ...values, iban: normalizeIban(values.iban) },
      });
      router.push("/vet/cards?updated=1");
    } catch {
      setErrorMessage("Не вдалося зберегти зміни. Спробуйте ще раз.");
    }
  };

  const handleDelete = () => {
    deleteCard(id, {
      onSuccess: () => router.push("/vet/cards?deleted=1"),
      onError: () => {
        setIsDeleteOpen(false);
        setErrorMessage("Не вдалося видалити картку");
      },
    });
  };

  // isLoading only covers a cold cache. With a stale list already cached the
  // card can be missing while a refetch is still in flight, which flashed
  // "Картку не знайдено" before the real record arrived.
  if (isLoading || (!card && isFetching)) {
    return (
      <div className="flex items-center justify-center py-10">
        <Pulse />
      </div>
    );
  }

  // A failed list request must not read as "this card does not exist" — the
  // record comes from the list, so both states collapse into `!card` otherwise.
  if (isError) {
    return (
      <div className="flex h-full flex-col py-[8px] md:py-0">
        <GoBack />
        <CardsLoadError onRetry={() => refetch()} />
      </div>
    );
  }

  if (!card) {
    return (
      <div className="flex h-full flex-col py-[8px] md:py-0">
        <GoBack />
        <p className="mt-[24px] text-[16px] font-[400] text-gray-900">
          Картку не знайдено
        </p>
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

      <GoBack />

      <h3 className="mb-[24px] mt-[16px] text-[18px] font-[600] leading-[1] text-gray-900">
        Редагування картки
      </h3>

      <CardForm form={form} isSubmitting={isUpdating} onSubmit={onSubmit} />

      <button
        type="button"
        onClick={() => setIsDeleteOpen(true)}
        disabled={isDeleting}
        className="mt-[24px] flex w-fit items-center gap-[8px] text-[14px] font-[400] leading-[1.4] text-[#f11c0e] transition-colors duration-200 hover:text-[#f54b29]">
        <Icon
          sprite="/sprites/sprite-sistem.svg"
          id="icon-trash"
          width="20px"
          height="20px"
          className="stroke-[#f11c0e] text-[#f11c0e]"
        />
        Видалити картку
      </button>

      <DeleteCardModal
        isOpen={isDeleteOpen}
        isLoading={isDeleting}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
