"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import GoBack from "@/components/GoBack";
import { GlobalMessage } from "@/components/MyPet/GlobalMessage";
import CardForm from "@/components/VetCards/CardForm";
import { useAddCard } from "@/hooks/cards/useAddCard";
import { cardSchema, CardFormValues } from "@/utils/schemas/card.schemas";
import { normalizeIban } from "@/utils/validation/validationCard";

export default function AddCardForm() {
  const router = useRouter();
  const { mutateAsync, isPending } = useAddCard();
  const [errorMessage, setErrorMessage] = useState("");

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

  const onSubmit = async (values: CardFormValues) => {
    try {
      await mutateAsync({ ...values, iban: normalizeIban(values.iban) });
      router.push("/vet/cards?created=1");
    } catch {
      setErrorMessage("Не вдалося додати картку. Спробуйте ще раз.");
    }
  };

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
        Додавання нової картки
      </h3>

      <CardForm form={form} isSubmitting={isPending} onSubmit={onSubmit} />
    </div>
  );
}
