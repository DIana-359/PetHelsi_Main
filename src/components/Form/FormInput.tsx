"use client";

import { useState } from "react";
import { Input, Tooltip } from "@heroui/react";
import { Control, FieldValues, Path, useController } from "react-hook-form";
import Icon from "@/components/Icon";

export const formLabelClass =
  "block text-[12px] font-[500] leading-[1.4] text-gray-700 mb-[8px]";

export const formInputClassNames = {
  inputWrapper:
    "bg-white border-[1px] border-primary-300 rounded-[12px] focus-within:border-primary-700 focus-within:ring-0 focus-within:ring-offset-0 focus-within:shadow-none",
  input:
    "text-[16px] font-[400] leading-[1.4] text-gray-900 placeholder:text-[14px] placeholder:font-[400] placeholder:leading-[1.4] placeholder:text-gray-400 outline-none",
  errorMessage: "text-[12px] font-[400] text-red-500",
};

interface FormInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  type?: string;
  isRequired?: boolean;
  hint?: string;
}

export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  isRequired,
  hint,
}: FormInputProps<T>) {
  const { field, fieldState } = useController({ control, name });
  const [isHintOpen, setIsHintOpen] = useState(false);

  return (
    <div className="w-full">
      {label && (
        <div className={`${formLabelClass} flex items-center gap-[4px]`}>
          <label htmlFor={name}>{label}</label>
          {/* The trigger sits outside the label and is a real button: inside the
              label a tap focused the input instead, and on touch there is no
              hover, so the hint was unreachable on phones and by keyboard. */}
          {hint && (
            <Tooltip
              content={hint}
              placement="right"
              isOpen={isHintOpen}
              onOpenChange={setIsHintOpen}
              classNames={{
                content:
                  "max-w-[160px] rounded-[8px] bg-white p-[12px] text-[12px] font-[400] leading-[1.4] text-gray-900 shadow-md",
              }}>
              <button
                type="button"
                aria-label={hint}
                onClick={() => setIsHintOpen((open) => !open)}
                className="flex items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary-700">
                <Icon
                  sprite="/sprites/sprite-sistem.svg"
                  id="icon-question_duotone_line"
                  width="16px"
                  height="16px"
                  className="text-gray-500"
                />
              </button>
            </Tooltip>
          )}
        </div>
      )}
      <Input
        id={name}
        name={field.name}
        ref={field.ref}
        value={(field.value as string) ?? ""}
        onChange={field.onChange}
        onBlur={field.onBlur}
        type={type}
        placeholder={placeholder}
        isRequired={isRequired}
        isInvalid={!!fieldState.error}
        errorMessage={fieldState.error?.message}
        classNames={formInputClassNames}
      />
    </div>
  );
}
