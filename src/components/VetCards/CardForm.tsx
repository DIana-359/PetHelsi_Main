"use client";

import { Button } from "@heroui/react";
import { UseFormReturn } from "react-hook-form";
import { FormInput } from "@/components/Form/FormInput";
import { FormCheckbox } from "@/components/Form/FormCheckbox";
import { getButtonClasses } from "@/utils/buttonClasses/buttonClasses";
import { CardFormValues } from "@/utils/schemas/card.schemas";

const PRIVACY_HINT =
  "Ця інформація видима лише вам. Використовуємо її для додаткового зв'язку з вами.";

interface CardFormProps {
  form: UseFormReturn<CardFormValues>;
  isSubmitting: boolean;
  onSubmit: (values: CardFormValues) => void;
}

export default function CardForm({
  form,
  isSubmitting,
  onSubmit,
}: CardFormProps) {
  const { control, handleSubmit } = form;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-[304px] flex-col gap-[16px]">
      <FormInput
        control={control}
        name="surname"
        label="Прізвище*"
        placeholder="Введіть ваше прізвище"
        isRequired
      />

      <FormInput
        control={control}
        name="name"
        label="Ім’я*"
        placeholder="Введіть ваше ім’я"
        isRequired
      />

      <FormInput
        control={control}
        name="patronymic"
        label="По батькові*"
        placeholder="Введіть ваше по батькові"
        isRequired
      />

      <FormInput
        control={control}
        name="iban"
        label="IBAN*"
        placeholder="UA 00 000000 0000000000000000000"
        hint={PRIVACY_HINT}
        isRequired
      />

      <FormInput
        control={control}
        name="tin"
        label="РНОКПП (ІПН)*"
        placeholder="0000000000"
        hint={PRIVACY_HINT}
        isRequired
      />

      <FormCheckbox control={control} name="isPrimary" label="Основна" />

      <Button
        type="submit"
        isDisabled={isSubmitting}
        isLoading={isSubmitting}
        className={`${getButtonClasses("primary", false)} mt-[8px] h-[48px] text-[16px] font-[400]`}>
        Зберегти зміни
      </Button>
    </form>
  );
}
