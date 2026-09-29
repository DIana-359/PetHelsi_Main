"use client";

import { Control, FieldValues, Path, useController } from "react-hook-form";

interface FormCheckboxProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
}

export function FormCheckbox<T extends FieldValues>({
  control,
  name,
  label,
}: FormCheckboxProps<T>) {
  const { field } = useController({ control, name });

  return (
    <label className="flex w-fit cursor-pointer items-center gap-[8px] text-[14px] font-[400] leading-[1.4] text-gray-900">
      <input
        id={name}
        type="checkbox"
        name={field.name}
        ref={field.ref}
        checked={Boolean(field.value)}
        onChange={(event) => field.onChange(event.target.checked)}
        onBlur={field.onBlur}
        className="h-[16px] w-[16px] cursor-pointer accent-primary-700"
      />
      {label}
    </label>
  );
}
