"use client";

import { Button } from "@heroui/react";
import Icon from "@/components/Icon";

interface CardsEmptyProps {
  onAddCard: () => void;
}

export default function CardsEmpty({ onAddCard }: CardsEmptyProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[8px] text-center">
      <Icon
        sprite="/sprites/sprite-sistem.svg"
        id="icon-credit-card"
        width="72px"
        height="72px"
        className="[--color1:currentColor] mb-[16px] stroke-primary-300 text-primary-300"
      />

      <p className="text-[18px] font-[600] leading-[1.4] text-gray-900">
        Ви ще не додали жодної картки :(
      </p>

      <p className="max-w-[320px] text-[14px] font-[400] leading-[1.4] text-gray-500">
        Додавайте картку, для зарахування коштів за консультації
      </p>

      <Button
        type="button"
        onPress={onAddCard}
        startContent={
          <Icon
            sprite="/sprites/sprite-sistem.svg"
            id="icon-plus"
            width="20px"
            height="20px"
            className="stroke-primary-700 text-primary-700"
          />
        }
        className="mt-[16px] h-[48px] w-full max-w-[304px] rounded-[8px] border-[1px] border-primary-700 bg-background text-[16px] font-[400] text-primary-700">
        Додати картку
      </Button>
    </div>
  );
}
