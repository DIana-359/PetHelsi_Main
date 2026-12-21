import { z } from "zod";
import {
  ibanRegex,
  normalizeIban,
  tinRegex,
} from "@/utils/validation/validationCard";

const personName = z
  .string()
  .min(1, { message: "Заповніть поле" })
  .min(2, { message: "Мінімум 2 символи" })
  .max(255, { message: "Максимум 255 символів" });

export const cardSchema = z.object({
  surname: personName,

  name: personName,

  patronymic: z
    .string()
    .min(1, { message: "Заповніть поле" })
    .max(255, { message: "Максимум 255 символів" }),

  iban: z
    .string()
    .min(1, { message: "Заповніть поле" })
    .superRefine((value, ctx) => {
      const normalized = normalizeIban(value);

      // normalizeIban strips whitespace, so a field holding only spaces passes
      // min(1) and arrives here empty. Without this it submitted an empty IBAN.
      if (!normalized) {
        ctx.addIssue({ code: "custom", message: "Заповніть поле" });
        return;
      }

      if (ibanRegex.test(normalized)) return;

      if (/^\d+$/.test(normalized)) {
        ctx.addIssue({
          code: "custom",
          message: `Додайте код країни: UA${normalized}`,
        });
        return;
      }

      ctx.addIssue({
        code: "custom",
        message: "Введіть IBAN у форматі UA та номер рахунку",
      });
    }),

  tin: z
    .string()
    .min(1, { message: "Заповніть поле" })
    .regex(tinRegex, { message: "ІПН має містити від 8 до 20 цифр" }),

  isPrimary: z.boolean(),
});

export type CardFormValues = z.infer<typeof cardSchema>;
